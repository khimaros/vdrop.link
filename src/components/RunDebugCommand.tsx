import { useForm } from 'react-hook-form';
import { veilidClient } from '../veilid';

export const RunDebugCommand = () => {
  const { register, handleSubmit, reset } = useForm<{ command: string }>();
  return (
    <>
      <h2>Run debug command</h2>
      <form
        onSubmit={handleSubmit(async (data) => {
          console.log(await veilidClient.debug(data.command));
          reset();
        })}
      >
        <input
          {...register('command')}
          placeholder="<command>"
          className="message-input"
        />{' '}
        &nbsp;
        <button type="submit">Run Cmd</button>
      </form>
    </>
  );
};
