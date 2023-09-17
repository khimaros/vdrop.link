import { dhtExample } from './veilid/veilid-routing-context';
import { AppMessageChat } from './components/AppMessageChat';
import { VeilidStatus } from './components/VeilidStatus';
import { RunDebugCommand } from './components/RunDebugCommand';
import { VeilidController } from './components/VeilidController';

function App() {
  return (
    <div>
      <h1>Veilid Example ReactJS</h1>
      <VeilidController />
      <VeilidStatus />
      <RunDebugCommand />
      <AppMessageChat />
      <button onClick={() => dhtExample()}>RUN DHT EXAMPLE</button>
    </div>
  );
}

export default App;
