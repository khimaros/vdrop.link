import {
  getVeilidCoreStartupConfig,
  veildCoreInitConfig,
} from './veilid-config';
import { veilidEventEmitter } from './veilid-event-emitter';
export * from './veilid-wasm';
import * as veilid from './veilid-wasm';
(window as any).veilid = veilid;
import {
  loadVeilidWasm,
  veilidClient,
  VeilidRoutingContext,
} from './veilid-wasm';

export async function initVeilid() {
  console.log('loading veilid wasm...');
  await loadVeilidWasm();
  console.log('veilid wasm loaded!');
}

export async function startVeilid(namespace: string) {
  const config = getVeilidCoreStartupConfig({
    namespace,
  });

  console.log('starting veilid core...');
  veilidClient.initializeCore(veildCoreInitConfig);

  veilidClient.startupCore(async (data) => {
    veilidEventEmitter.emit(data.kind, data);
  }, JSON.stringify(config));

  return veilidClient;
}

// Listen to updates, and `attach()` once startup is complete.
veilidEventEmitter.on('Log', (data) => {
  if (data?.kind === 'Log') {
    switch (data?.log_level) {
      case 'Warn':
        console.warn(data.message);
        break;
      case 'Info':
        console.info(data.message);
        break;
      case 'Debug':
        console.log(data.message);
        break;
      default:
        console.log(data.message);
        break;
    }
  } else if (
    data.kind !== 'Network' &&
    data.kind !== 'RouteChange' &&
    data.kind !== 'Attachment' &&
    data.kind !== 'Config'
  ) {
    console.log(data);
  }

  if (
    data.kind === 'Log' &&
    data?.message?.includes('Veilid API startup complete')
  ) {
    console.log('veilid core started!');
    veilidClient.attach();
    console.log('Veilid Version', veilidClient.version());
  }
});

export async function stopVeilid() {
  if (ROUTING_CONTEXT_SINGLETON) {
    ROUTING_CONTEXT_SINGLETON.free();
  }
  await veilidClient.detach();
  await veilidClient.shutdownCore();
}

let ROUTING_CONTEXT_SINGLETON: VeilidRoutingContext | undefined;
export function getRoutingContext() {
  if (!ROUTING_CONTEXT_SINGLETON) {
    ROUTING_CONTEXT_SINGLETON = VeilidRoutingContext.create()
      .withPrivacy()
      .withSequencing('EnsureOrdered');
  }
  return ROUTING_CONTEXT_SINGLETON;
}
