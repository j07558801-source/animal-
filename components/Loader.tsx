
import React from 'react';
import { PawPrintIcon } from './icons/PawPrintIcon';

const messages = [
  "Analyzing pixels...",
  "Consulting the animal kingdom...",
  "Waking up the AI...",
  "Identifying species...",
  "Fetching fun facts...",
  "Almost there..."
];

export const Loader: React.FC = () => {
  const [message, setMessage] = React.useState(messages[0]);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setMessage(prevMessage => {
        const currentIndex = messages.indexOf(prevMessage);
        const nextIndex = (currentIndex + 1) % messages.length;
        return messages[nextIndex];
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex flex-col items-center justify-center z-50">
      <div className="relative flex items-center justify-center">
        <div className="absolute w-24 h-24 border-4 border-slate-500 rounded-full"></div>
        <div className="absolute w-24 h-24 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
        <PawPrintIcon className="h-12 w-12 text-sky-400" />
      </div>
      <p className="mt-6 text-lg text-white transition-opacity duration-500">{message}</p>
    </div>
  );
};
