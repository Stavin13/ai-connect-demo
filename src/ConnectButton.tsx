import { useAiConnect } from '@tensorpass/aiconnect-react';

export function ConnectButton() {
  const { state, client, openPicker } = useAiConnect();
  if (state.status === 'connected') {
    return (
      <p className="connect">
        Connected with {state.providerName}
        {state.model ? ` (${state.model})` : ''}
        <button type="button" onClick={() => client.disconnect()}>Disconnect</button>
      </p>
    );
  }
  return <button type="button" className="connect" onClick={openPicker}>AI mode</button>;
}
