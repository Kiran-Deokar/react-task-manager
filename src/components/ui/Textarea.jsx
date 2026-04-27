export function Textarea({ label, error, className = '', ...rest }) {
  return (
    <div className={className}>
      {label && <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-1.5 ml-1">{label}</label>}
      <textarea 
        className={`w-full bg-white border border-surface-200 rounded-xl px-4 py-3 text-sm text-text-main placeholder:text-text-light focus:outline-none focus:ring-2 focus:ring-primary-500/10 focus:border-primary-500 transition-all resize-none ${error ? 'border-red-300' : ''}`} 
        {...rest} 
      />
      {error && <p className="mt-1 text-xs text-red-500 ml-1">{error}</p>}
    </div>
  );
}