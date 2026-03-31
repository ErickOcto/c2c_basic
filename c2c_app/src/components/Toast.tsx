import { useState } from 'react';

interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

let toastId = 0;
let setToastsGlobal: React.Dispatch<React.SetStateAction<Toast[]>> | null = null;

export function showToast(message: string, type: 'success' | 'error' | 'info' = 'success') {
  if (setToastsGlobal) {
    const id = ++toastId;
    setToastsGlobal(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToastsGlobal?.(prev => prev.filter(t => t.id !== id));
    }, 3000);
  }
}

export default function ToastContainer() {
  const [toasts, setToasts] = useState<Toast[]>([]);
  setToastsGlobal = setToasts;

  return (
    <div className="toast-container">
      {toasts.map(toast => (
        <div key={toast.id} className={`toast toast-${toast.type}`}>
          {toast.type === 'success' && '✅ '}
          {toast.type === 'error' && '❌ '}
          {toast.type === 'info' && 'ℹ️ '}
          {toast.message}
        </div>
      ))}
    </div>
  );
}
