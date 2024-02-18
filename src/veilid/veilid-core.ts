import {
  getVeilidCoreStartupConfig,
  veildCoreInitConfig,
} from './veilid-config';
import { veilidEventEmitter } from './veilid-event-emitter';
export * from './veilid-wasm';
import * as veilid from './veilid-wasm';
import { v4 as uuidV4 } from 'uuid';
// Attach veilid-wasm to global window for easy console debugging.
(window as any).veilid = veilid;
import {
  loadVeilidWasm,
  veilidClient,
  VeilidRoutingContext,
} from './veilid-wasm';

let loadVeilidWasmPromise: Promise<veilid.InitOutput>;
let isVeilidWasmLoaded = false;
export async function initVeilid() {
  if (isVeilidWasmLoaded) {
    return;
  }
  if (!loadVeilidWasmPromise) {
    console.log('loading veilid-wasm...');
    loadVeilidWasmPromise = loadVeilidWasm();
  }
  await loadVeilidWasmPromise;
  isVeilidWasmLoaded = true;
  console.log('veilid-wasm loaded!');
}

let IS_VEILID_RUNNING = false;

export function isVeilidRunning() {
  return IS_VEILID_RUNNING;
}

export async function startVeilid() {
  const config = getVeilidCoreStartupConfig({
    namespace: `vdrop-link-${uuidV4()}`,
    password: 'singleton',
  });

  console.log('starting veilid core...');
  await veilidClient.initializeCore(veildCoreInitConfig);

  veilidClient.startupCore(async (data) => {
    veilidEventEmitter.emit(data.kind, data);
  }, JSON.stringify(config));

  return veilidClient;
}

// Listen to updates, and `attach()` once startup is complete.
veilidEventEmitter.on('Log', (data) => {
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

  // TODO: Wonder if there's a better way to detect startup complete.
  if (data.message?.includes('Veilid API startup complete')) {
    console.log('veilid core started!');
    IS_VEILID_RUNNING = true;
    console.log('Veilid Version', veilidClient.versionString());
    console.log('attaching to veilid network');
    veilidClient.attach();
  }
});

veilidEventEmitter.on('RouteChange', (routeChange) => {
  console.log('ROUTE CHANGE', routeChange);
});

export async function stopVeilid() {
  if (ROUTING_CONTEXT_SINGLETON) {
    ROUTING_CONTEXT_SINGLETON.free();
    ROUTING_CONTEXT_SINGLETON = undefined;
  }
  if (isVeilidRunning()) {
    IS_VEILID_RUNNING = false;
    await veilidClient.detach();
    await veilidClient.shutdownCore();
  }
}

let ROUTING_CONTEXT_SINGLETON: VeilidRoutingContext | undefined;
export function getRoutingContext() {
  if (!ROUTING_CONTEXT_SINGLETON) {
    ROUTING_CONTEXT_SINGLETON = VeilidRoutingContext.create()
      .withDefaultSafety()
      .withSequencing('EnsureOrdered');
  }
  return ROUTING_CONTEXT_SINGLETON;
}
