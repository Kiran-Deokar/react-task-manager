export function EmptyState({ icon = 'fa-inbox', title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-20 h-20 rounded-3xl bg-surface-50 flex items-center justify-center mb-6 border border-surface-100">
        <i className={`fa-solid ${icon} text-3xl text-text-light`}></i>
      </div>
      <h3 className="text-lg font-bold text-surface-800 mb-2">{title}</h3>
      <p className="text-sm text-text-muted mb-8 max-w-sm leading-relaxed">{description}</p>
      {action}
    </div>
  );
}