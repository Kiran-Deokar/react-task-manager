import React from 'react';

export function Button({ children, variant = 'primary', size = 'md', disabled, loading, className = '', onClick, type = 'button', ...rest }) {
  const base = 'inline-flex items-center justify-center font-semibold transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    // In v4, 'shadow-primary-500/20' works natively with arbitrary values
    primary:   'bg-primary-500 hover:bg-primary-600 text-white shadow-soft rounded-full',
    secondary: 'bg-white border border-surface-200 text-text-main hover:bg-surface-50 hover:border-surface-300 rounded-xl',
    gradient:  'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-soft hover:shadow-glow rounded-full',
    ghost:     'text-text-muted hover:bg-surface-100 text-text-main rounded-xl',
  };
  
  const sizes = { sm: 'px-4 py-2 text-xs', md: 'px-6 py-2.5 text-sm', lg: 'px-8 py-3 text-base' };
  
  return (
    <button
      type={type} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || loading} onClick={onClick} {...rest}
    >
      {loading && <i className="fa-solid fa-circle-notch spinner mr-2"></i>}
      {children}
    </button>
  );
}