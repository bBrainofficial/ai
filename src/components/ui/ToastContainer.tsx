import { useEffect } from 'react';
import { useToastStore } from '../../hooks/useToastStore';

export const ToastContainer = (): JSX.Element => {
  const { messages, remove } = useToastStore();

  useEffect(() => {
    const timers = messages.map((msg) =>
      window.setTimeout(() => {
        remove(msg.id);
      }, 3000)
    );
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, [messages, remove]);

  return (
    <div className="fixed end-4 top-4 z-50 space-y-2">
      {messages.map((message) => (
        <div key={message.id} className="rounded-md bg-gray-900 px-4 py-2 text-sm text-white shadow-md">
          {message.message}
        </div>
      ))}
    </div>
  );
};
