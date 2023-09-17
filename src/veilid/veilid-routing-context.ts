import { veilidBase64Decode, veilidBase64Encode } from '../utils/b64-utils';
import { getRoutingContext, veilidCrypto } from './veilid-core';

export async function sendAppMessage(nodeId: string, message: string) {
  const routingContext = getRoutingContext();

  await routingContext.appMessage(nodeId, veilidBase64Encode(message));
}

export async function dhtExample() {
  const routingContext = getRoutingContext();

  console.log(veilidCrypto.validCryptoKinds());
  const bestKind = veilidCrypto.bestCryptoKind();
  console.log('best crypto kind', bestKind);

  const dhtRecord = await routingContext.createDhtRecord(
    {
      kind: 'DFLT',
      o_cnt: 1,
    },
    bestKind
  );
  console.log('created dht record', dhtRecord);

  // const dhtRecord = await routingContext.openDhtRecord(
  //   existingDhtRecord.key,
  //   `${existingDhtRecord.owner}:${existingDhtRecord.owner_secret}`
  // );
  // console.log('got existing dht record', dhtRecord);

  const setValueRes = await routingContext.setDhtValue(
    dhtRecord.key,
    0,
    veilidBase64Encode('🚀 This example DHT data with unicode a Ā 𐀀 文 🚀')
  );
  console.log('set dht record value', setValueRes);

  const getValueRes = await routingContext.getDhtValue(dhtRecord.key, 0, true);
  console.log('get dht record value', getValueRes);
  console.log(
    'base64 decoded data:',
    getValueRes?.data ? veilidBase64Decode(getValueRes?.data) : 'no data'
  );

  await routingContext.closeDhtRecord(dhtRecord.key);
  console.log('closed dht record');
}
