import { useVeilidStateSelector } from '../hooks/veilid-hooks';

export const VeilidStatus = () => {
  const numPeers = useVeilidStateSelector(
    (state) => state.network?.peers.length
  );

  const nodeId = useVeilidStateSelector(
    (state) =>
      (
        state.config?.config.network.routing_table
          .node_id as unknown as string[]
      )?.[0]
  );

  const attachmentState = useVeilidStateSelector((state) => {
    return state.attachment?.state;
  });

  return (
    <>
      <h2>Veilid status</h2>
      <p>
        Node ID: &nbsp;
        <input readOnly value={nodeId ?? ''} className="node-id-input" />
      </p>
      <p>
        peers: {numPeers || 0} | {attachmentState ?? 'Detached'}
      </p>
    </>
  );
};
