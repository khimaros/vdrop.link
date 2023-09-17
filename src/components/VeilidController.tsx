import { useForm } from 'react-hook-form';
import { startVeilid, stopVeilid } from '../veilid';

export const VeilidController = () => {
  const {
    register: registerStartup,
    handleSubmit: handleStartupSubmit,
    formState: { isValid },
  } = useForm<{
    namespace: string;
  }>();
  return (
    <form
      onSubmit={handleStartupSubmit((data) => {
        if (data.namespace) {
          startVeilid(data.namespace);
        }
      })}
    >
      <input
        {...registerStartup('namespace', {
          validate: (value) => {
            return !!value;
          },
        })}
        placeholder="namespace"
      />{' '}
      &nbsp;
      <button type="submit" disabled={!isValid}>
        Start veilid
      </button>{' '}
      &nbsp;
      <button type="button" onClick={() => stopVeilid()}>
        Stop veilid
      </button>
    </form>
  );
};
