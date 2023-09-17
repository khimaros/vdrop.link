// VeilidWasm uses a URL-encoded form of Base64 when sending data
//   for fields that take/store arbitrary bytes, like appMessage or DHT keys/values.

// TextDecoder/TextEncoder is used to solve "The Unicode Problem"
// https://stackoverflow.com/a/30106551

export function veilidBase64Encode(data: string) {
  return urlencodeBase64(bytesToBase64(new TextEncoder().encode(data)));
}

export function veilidBase64Decode(b64: string) {
  return new TextDecoder().decode(base64ToBytes(urldecodeBase64(b64)));
}

(window as any).veilidBase64Decode = veilidBase64Decode;
(window as any).veilidBase64Encode = veilidBase64Encode;

function urlencodeBase64(b64: string) {
  return b64.replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

function urldecodeBase64(b64: string) {
  b64 = b64.replace(/-/g, '+').replace(/_/g, '/');
  const rem = b64.length % 4;
  if (rem === 2) {
    return `${b64}==`;
  } else if (rem === 3) {
    return `${b64}=`;
  }
  return b64;
}

function base64ToBytes(base64: string) {
  const binString = atob(base64);
  return Uint8Array.from(binString as any, (m) => (m as any).codePointAt(0));
}

function bytesToBase64(bytes: Uint8Array) {
  const binString = Array.from(bytes, (x: number) =>
    String.fromCodePoint(x)
  ).join('');
  return btoa(binString);
}
