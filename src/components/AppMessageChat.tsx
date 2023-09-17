import * as React from 'react';
import { useForm } from 'react-hook-form';
import { sendAppMessage } from '../veilid/veilid-routing-context';
import { VeilidAppMessage } from '../veilid';
import { useOnVeilidUpdate } from '../hooks/veilid-hooks';
import { veilidBase64Decode } from '../utils/b64-utils';

type Messages = VeilidAppMessage[];

export const AppMessageChat = () => {
  const {
    handleSubmit,
    register,
    resetField,
    formState: { isValid },
  } = useForm<{
    nodeId: string;
    message: string;
  }>({
    defaultValues: {},
  });

  const [messages, setMessages] = React.useState<Messages>([]);

  const bottomOfMessagesRef = React.useRef<HTMLDivElement>(null);

  const onVeilidUpdate = React.useCallback(
    ({ sender, message }: VeilidAppMessage) => {
      setMessages((messages) => [
        ...messages,
        {
          sender,
          message: veilidBase64Decode(message),
        },
      ]);
    },
    [setMessages]
  );
  useOnVeilidUpdate('AppMessage', onVeilidUpdate);

  React.useLayoutEffect(() => {
    if (messages.length) {
      bottomOfMessagesRef.current?.scrollIntoView();
    }
  }, [messages]);

  return (
    <>
      <h2>Send app_message</h2>
      <form
        onSubmit={handleSubmit(({ nodeId, message }) => {
          sendAppMessage(nodeId, message);
          setMessages((messages) => [
            ...messages,
            {
              sender: 'You',
              message,
            },
          ]);
          resetField('message');
        })}
      >
        Target Node ID: &nbsp;
        <input
          {...register('nodeId', {
            validate: (value) => !!value,
          })}
          placeholder="<target-id>"
          className="node-id-input"
        />
        <div className="chat-messages">
          {messages.map(({ sender, message }, index) => {
            return (
              <p
                key={index}
                className={
                  sender === 'You'
                    ? 'chat-message-sent'
                    : 'chat-message-received'
                }
              >
                <span className="chat-message-sender">
                  {sender ?? '<unknown sender id>'}
                </span>
                <br />
                {message}
              </p>
            );
          })}
          <span ref={bottomOfMessagesRef} />
        </div>
        <input
          {...register('message', {
            validate: (value) => !!value,
          })}
          placeholder="<message>"
          className="message-input"
        />{' '}
        &nbsp;
        <button type="submit" disabled={!isValid}>
          Send
        </button>
      </form>
    </>
  );
};
