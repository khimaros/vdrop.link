import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css';

import { initVeilid } from './veilid';
import { VeilidProvider } from './hooks/veilid-hooks.tsx';

// Load the WASM module
await initVeilid();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <VeilidProvider>
      <App />
    </VeilidProvider>
  </React.StrictMode>
);
