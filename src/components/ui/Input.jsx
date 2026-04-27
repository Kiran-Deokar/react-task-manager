export function Input({ label, error, icon, className = '', ...rest }) {
  return (
    <div className={className}>
      {label && <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-1.5 ml-1">{label}</label>}
      <div className="relative group">
        {icon && <i className={`fa-solid ${icon} absolute left-4 top-1/2 -translate-y-1/2 text-text-light group-focus-within:text-primary-500 transition-colors`}></i>}
        <input 
          className={`w-full bg-white border border-surface-200 rounded-xl py-3 ${icon ? 'pl-11 pr-4' : 'px-4'} text-sm text-text-main placeholder:text-text-light focus:outline-none focus:ring-2 focus:ring-primary-500/10 focus:border-primary-500 transition-all shadow-inner-light`} 
          {...rest} 
        />
      </div>
      {error && <p className="mt-1 text-xs text-red-500 ml-1">{error}</p>}
    </div>
  );
}