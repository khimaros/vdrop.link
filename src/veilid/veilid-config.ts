import { veilidClient, VeilidConfig, VeilidWASMConfig } from './veilid-core';
export interface VeilidConfigOptions {
  namespace: string;
  password: string;
}

export const veildCoreInitConfig: VeilidWASMConfig = {
  logging: {
    api: {
      enabled: true,
      level: 'Info',
      ignoreLogTargets: [],
    },
    performance: {
      enabled: false,
      level: 'Info',
      timings: false,
      ignoreLogTargets: [],
    },
  },
};

// browsers have no secure storage and can only reach the network over
// websockets, so we start from the wasm defaults (ws-only transport and the
// current bootstrap) and only override what a browser node needs.
export function getVeilidCoreStartupConfig(options: VeilidConfigOptions) {
  const defaultConfig = veilidClient.defaultConfig();
  const config: VeilidConfig = {
    ...defaultConfig,
    programName: 'vdrop.link',
    namespace: options.namespace,
    protectedStore: {
      ...defaultConfig.protectedStore,
      allowInsecureFallback: true,
      alwaysUseInsecureStorage: true,
      deviceEncryptionKeyPassword: options.password,
    },
  };

  return config;
}
