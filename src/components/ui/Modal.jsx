export function Modal({ isOpen, onClose, title, children, maxWidth = 'max-w-lg' }) {
  if (!isOpen) return null;
  return (
    // Backdrop
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in" 
         style={{ backgroundColor: 'rgba(15, 23, 42, 0.4)' }} onClick={onClose}>
      
      {/* Content */}
      <div className={`glass w-full ${maxWidth} max-h-[90vh] overflow-y-auto rounded-3xl shadow-glow`} onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-8 py-6 border-b border-surface-100">
          <h3 className="text-xl font-bold text-surface-900">{title}</h3>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-xl text-text-light hover:text-text-main hover:bg-surface-100 transition-colors">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div className="p-8">{children}</div>
      </div>
    </div>
  );
}