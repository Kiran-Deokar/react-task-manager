import { useContext } from 'react';
import { ToastContext } from '../contexts/ToastContext.jsx';

export function ToastContainer() {
  const { toasts } = useContext(ToastContext);
  if (!toasts) return null;
  
  const typeStyles = {
    success: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    error: 'bg-red-50 border-red-200 text-red-700',
    warning: 'bg-amber-50 border-amber-200 text-amber-700',
    info: 'bg-surface-50 border-surface-200 text-surface-700',
  };
  
  const typeIcons = {
    success: 'fa-circle-check', error: 'fa-circle-xmark', warning: 'fa-triangle-exclamation', info: 'fa-circle-info',
  };

  return (
    <div className="fixed top-6 right-6 z-[100] flex flex-col gap-3" style={{ maxWidth: '400px' }}>
      {toasts.map(t => (
        <div key={t.id} className={`glass-dark shadow-glow border px-5 py-4 rounded-2xl flex items-center gap-3 transform transition-all duration-300 ${t.exiting ? 'opacity-0 translate-x-10' : 'opacity-100 translate-x-0'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${typeStyles[t.type].split(' ')[0]}`}>
            <i className={`fa-solid ${typeIcons[t.type]}`}></i>
          </div>
          <div className="flex-1">
            <span className="text-sm font-bold text-white block leading-snug">{t.message}</span>
          </div>
        </div>
      ))}
    </div>
  );
}