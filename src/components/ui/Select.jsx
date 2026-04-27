export function Select({ label, error, options, placeholder, className = '', ...rest }) {
  return (
    <div className={className}>
      {label && <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-1.5 ml-1">{label}</label>}
      <div className="relative group">
        <select className={`w-full bg-white border border-surface-200 rounded-xl py-3 px-4 text-sm text-text-main focus:outline-none focus:ring-2 focus:ring-primary-500/10 focus:border-primary-500 transition-all appearance-none cursor-pointer ${error ? 'border-red-300' : ''}`} {...rest}>
          {placeholder && <option value="">{placeholder}</option>}
          {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <i className="fa-solid fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-text-light pointer-events-none group-focus-within:text-primary-500 transition-colors text-xs"></i>
      </div>
      {error && <p className="mt-1 text-xs text-red-500 ml-1">{error}</p>}
    </div>
  );
}