import {
  DHTSchema,
  Nonce,
  RecordKey,
  SharedSecret,
  getRoutingContext,
  veilidClient,
  veilidCrypto,
} from '../veilid';
import { textDecoder, textEncoder } from '../utils/marshalling-utils';
import pRetry from 'p-retry';

const SUBKEY_MAX_SIZE_BYTES = 32 * 1024; // 32KB
const DHTKEY_MAX_SIZE_BYTES = 1024 * 1024; // 1MB

// the crypto system is instance-based since veilid-wasm 0.5; grab the best
// available kind lazily so we never touch wasm before it is loaded.
const getCryptoSystem = () =>
  veilidClient.getCrypto(veilidCrypto.CRYPTO_KIND_VLD0);

const getSubkeyCount = (schema: DHTSchema): number =>
  'DFLT' in schema ? schema.DFLT.oCnt : schema.SMPL.oCnt;

function times<T>(n: number, iter: (i: number) => T): T[] {
  const result = [];
  for (let i = 0; i < n; i++) {
    result.push(iter(i));
  }
  return result;
}

export interface DhtFileHeader {
  file: {
    name: string;
    size: number;
    type: string;
    lastModified: number;
  };
  keys: string[]; // probably supports like 512MB, but let's limit to 32MB
}

type OnProgress = (progress: number) => void;

const chunkBytes = (bytes: Uint8Array, chunkSize: number): Uint8Array[] => {
  const numChunks = Math.ceil(bytes.byteLength / chunkSize);
  const chunks: Uint8Array[] = [];
  for (let chunkIndex = 0; chunkIndex < numChunks; chunkIndex++) {
    const byteOffset = chunkIndex * chunkSize;
    const byteLength = Math.min(bytes.byteLength - byteOffset, chunkSize);

    const chunkBytes = bytes.subarray(byteOffset, byteOffset + byteLength);

    chunks.push(chunkBytes);
  }
  return chunks;
};

// prefix the ciphertext with the raw nonce bytes so decryption can recover it.
const encryptBytes = (
  crypto: veilidCrypto,
  bytes: Uint8Array,
  sharedSecret: SharedSecret
): Uint8Array => {
  const nonce = crypto.randomNonce();
  const nonceBytes = nonce.toArray();

  const encryptedBytes = crypto.encryptAead(bytes, nonce, sharedSecret);

  const result = new Uint8Array(nonceBytes.length + encryptedBytes.length);
  result.set(nonceBytes, 0);
  result.set(encryptedBytes, nonceBytes.length);
  return result;
};

const decryptBytes = (
  crypto: veilidCrypto,
  bytes: Uint8Array,
  sharedSecret: SharedSecret
): Uint8Array => {
  const nonceLength = crypto.nonceLength();
  const nonce = new Nonce(bytes.subarray(0, nonceLength));
  const encryptedBytes = bytes.subarray(nonceLength);

  return crypto.decryptAead(encryptedBytes, nonce, sharedSecret);
};

const storeBytesIntoKeys = async (
  crypto: veilidCrypto,
  bytes: Uint8Array,
  onProgress?: OnProgress
): Promise<string[]> => {
  const dataChunks = chunkBytes(bytes, DHTKEY_MAX_SIZE_BYTES);
  console.log('Split file across', dataChunks.length, 'DHT keys');

  let progress = 0;

  const keys = [];
  for (const data of dataChunks) {
    const subKeys = chunkBytes(data, SUBKEY_MAX_SIZE_BYTES);

    const routingContext = getRoutingContext();
    const record = await routingContext.createDHTRecord(crypto.kind, {
      DFLT: { oCnt: subKeys.length },
    });

    try {
      await Promise.all(
        subKeys.map(async (subKey, index) => {
          return pRetry(
            async () => {
              const result = await routingContext.setDHTValue(
                record.key,
                index,
                subKey
              );

              if (result) {
                throw new Error(
                  `Error setting subkey: ${index + 1} for key: ${record.key}`
                );
              }
              progress += (1 / dataChunks.length) * (1 / subKeys.length);
              onProgress?.(progress);
            },
            {
              retries: 3,
            }
          );
        })
      );
    } finally {
      await routingContext.closeDHTRecord(record.key);
    }
    keys.push(record.key.toString());
  }

  return keys;
};

const loadBytesFromKeys = async (keys: string[], onProgress: OnProgress) => {
  let progress = 0;
  const routingContext = getRoutingContext();
  const chunks = [];
  console.log('Loading file that is split across', keys.length, 'DHT keys');
  for (const key of keys) {
    const record = await routingContext.openDHTRecord(RecordKey.parse(key));
    const subkeyCount = getSubkeyCount(record.schema);

    try {
      chunks.push(
        await Promise.all(
          times(subkeyCount, async (index) => {
            return pRetry(
              async () => {
                const value = await routingContext.getDHTValue(
                  record.key,
                  index,
                  true
                );
                if (value?.data) {
                  progress += (1 / keys.length) * (1 / subkeyCount);
                  onProgress?.(progress);
                  return value.data;
                } else {
                  throw new Error(
                    `Error fetching subkey: ${index + 1} for key: ${key}`
                  );
                }
              },
              {
                retries: 3,
              }
            );
          })
        )
      );
    } finally {
      await routingContext.closeDHTRecord(record.key);
    }
  }

  const blocks = chunks.reduce((blocks, chunk) => {
    blocks.push(...chunk);
    return blocks;
  }, []);

  const totalBytes = blocks.reduce(
    (total, block) => total + block.byteLength,
    0
  );
  let byteOffset = 0;

  const bytes = new Uint8Array(totalBytes);
  for (let i = 0; i < blocks.length; i++) {
    bytes.set(blocks[i], byteOffset);
    byteOffset += blocks[i].byteLength;
  }
  return bytes;
};

interface StoreDhtFileOptions {
  file: File;
  onProgress?: (progress: number) => void;
}
export const storeDhtFile = async ({
  file,
  onProgress,
}: StoreDhtFileOptions): Promise<string> => {
  onProgress?.(0);

  const crypto = getCryptoSystem();
  const sharedSecret = crypto.randomSharedSecret();

  const fileBuffer = await file.arrayBuffer();

  const fileBytes = new Uint8Array(fileBuffer);

  const fileEncrypted = encryptBytes(crypto, fileBytes, sharedSecret);

  const keys = await storeBytesIntoKeys(crypto, fileEncrypted, onProgress);

  // header
  const header: DhtFileHeader = {
    file: {
      name: file.name,
      size: file.size,
      type: file.type,
      lastModified: file.lastModified,
    },
    keys,
  };
  const headerBytes = textEncoder.encode(JSON.stringify(header));

  const headerSubKey = encryptBytes(crypto, headerBytes, sharedSecret);

  const routingContext = getRoutingContext();

  const record = await routingContext.createDHTRecord(crypto.kind, {
    DFLT: { oCnt: 1 },
  });
  await routingContext.setDHTValue(record.key, 0, headerSubKey);
  await routingContext.closeDHTRecord(record.key);

  return formatFileKey(record.key, sharedSecret);
};

// the file key is the record key followed by the shared secret. a record key
// serializes as "CryptoKind:record[:encryptionKey]" so it can itself contain a
// colon, but a shared secret is always exactly "CryptoKind:secret". so the last
// two colon-separated segments are the secret and everything before is the key.
function formatFileKey(key: RecordKey, secret: SharedSecret) {
  return `${key.toString()}:${secret.toString()}`;
}

function parseFileKey(fileKey: string): FileKeyData {
  const segments = fileKey.split(':');
  const secret = segments.slice(-2).join(':');
  const key = segments.slice(0, -2).join(':');

  return {
    key: RecordKey.parse(key),
    secret: SharedSecret.parse(secret),
  };
}

export type FileKeyData = {
  key: RecordKey;
  secret: SharedSecret;
};

export interface LoadFileOptions {
  fileKey: string;
  onProgress: (progress: number) => void;
}

interface LoadFileHeaderResult {
  header: DhtFileHeader;
  secret: SharedSecret;
  key: RecordKey;
}

export const loadDhtFileHeader = async (
  fileKey: string
): Promise<LoadFileHeaderResult> => {
  const { key, secret } = parseFileKey(fileKey);
  const routingContext = getRoutingContext();
  const record = await routingContext.openDHTRecord(key);

  try {
    const crypto = getCryptoSystem();
    const headerSubKeyEnc = await routingContext.getDHTValue(key, 0, false);

    if (!headerSubKeyEnc?.data) {
      throw new Error('DHT File Header data is empty');
    }

    const headerSubKey = decryptBytes(crypto, headerSubKeyEnc.data, secret);
    const header: DhtFileHeader = JSON.parse(textDecoder.decode(headerSubKey));
    return {
      header,
      key,
      secret,
    };
  } finally {
    routingContext.closeDHTRecord(record.key);
  }
};

export const loadDhtFile = async ({
  fileKey,
  onProgress,
}: LoadFileOptions): Promise<File> => {
  onProgress(0);

  const crypto = getCryptoSystem();
  const { header, secret } = await loadDhtFileHeader(fileKey);

  const fileBytesEnc = await loadBytesFromKeys(header.keys, onProgress);
  const fileData = decryptBytes(crypto, fileBytesEnc, secret);

  // copy into an ArrayBuffer-backed view so it satisfies BlobPart.
  const file = new File([new Uint8Array(fileData)], header.file.name, {
    lastModified: header.file.lastModified,
    type: header.file.type,
  });

  return file;
};
