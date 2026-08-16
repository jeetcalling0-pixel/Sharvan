import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export interface ToastProps {
  id?: string;
  type?: 'success' | 'error' | 'info';
  message: string;
  onClose: () => void;
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({
  type = 'success',
  message,
  onClose,
  duration = 3500,
}) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />,
    info: <Info className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />,
  };

  const bgColors = {
    success: 'bg-white dark:bg-[#1C1C1E] border-amber-500/30 text-[#171717] dark:text-white',
    error: 'bg-white dark:bg-[#1C1C1E] border-red-500/30 text-[#171717] dark:text-white',
    info: 'bg-white dark:bg-[#1C1C1E] border-amber-500/30 text-[#171717] dark:text-white',
  };

  return (
    <div
      role="alert"
      id="app-toast"
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-lg shadow-xl border ${bgColors[type]} transition-all animate-in fade-in slide-in-from-bottom-5 duration-300 max-w-sm`}
    >
      {icons[type]}
      <p className="text-sm font-medium pr-2 font-sans-modern">{message}</p>
      <button
        onClick={onClose}
        className="p-1 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors ml-auto"
        aria-label="Close notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
