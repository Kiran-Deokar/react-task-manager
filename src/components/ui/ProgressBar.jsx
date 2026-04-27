export function ProgressBar({ value, color = 'bg-primary-500', className = '' }) {
  const pct = Math.min(100, Math.max(0, value));
  return (
    <div className={`w-full h-2 bg-surface-100 rounded-full overflow-hidden ${className}`}>
      <div className={`h-full rounded-full ${color} transition-all duration-1000 ease-out`} style={{ width: pct + '%' }}></div>
    </div>
  );
}