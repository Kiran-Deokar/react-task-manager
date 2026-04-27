const statusConfig = {
  active: {
    label: 'Active',
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    dot: 'bg-emerald-500',
    border: 'border-l-emerald-500',
  },
  completed: {
    label: 'Completed',
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    dot: 'bg-blue-500',
    border: 'border-l-blue-500',
  },
  on_hold: {
    label: 'On Hold',
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    dot: 'bg-amber-500',
    border: 'border-l-amber-500',
  },
  archived: {
    label: 'Archived',
    bg: 'bg-surface-200',
    text: 'text-gray-500',
    dot: 'bg-gray-400',
    border: 'border-l-gray-300',
  },
};

export function StatusBadge({ status }) {
  const cfg = statusConfig[status] || statusConfig.active;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide uppercase whitespace-nowrap ${cfg.bg} ${cfg.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot} ${status === 'active' ? 'animate-pulse' : ''}`} />
      {cfg.label}
    </span>
  );
}

function formatDate(dateStr) {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now - date;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
  });
}

export function ProjectCard({ project, onOpen, onDelete, isAdmin }) {
  const totalT = project.tasks_count || 0;
  const doneT = project.completed_tasks_count || 0;
  const overdueT = project.overdue_tasks_count || 0;
  const inProgressT = Math.max(0, totalT - doneT - overdueT);
  const pct = totalT > 0 ? Math.round((doneT / totalT) * 100) : 0;

  const status = project.status || 'active';
  const cfg = statusConfig[status] || statusConfig.active;
  const isComplete = status === 'completed';

  return (
    <div
      className={`group bg-white rounded-3xl border border-surface-200 border-l-[3px] ${cfg.border} shadow-card hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 p-6 flex flex-col cursor-pointer`}
      onClick={() => onOpen(project.id)}
    >
      {/* Header */}
      <div className="flex justify-between mb-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-[15px] font-bold text-gray-900 leading-snug truncate group-hover:text-gray-600 transition-colors">
            {project.name}
          </h3>
          {project.description && (
            <p className="text-[13px] text-gray-400 mt-1.5 line-clamp-2 leading-relaxed">
              {project.description}
            </p>
          )}
        </div>
        <div className="ml-2 shrink-0">
          <StatusBadge status={status} />
        </div>
      </div>

      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Progress</span>
          <span className={`text-[13px] font-bold tabular-nums ${
            isComplete ? 'text-blue-600' :
            pct >= 75 ? 'text-emerald-600' :
            pct >= 40 ? 'text-sky-600' :
            'text-gray-500'
          }`}>
            {pct}%
          </span>
        </div>
        <div className="h-2.5 bg-surface-200 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ease-out ${
              isComplete ? 'bg-gradient-to-r from-blue-400 to-blue-500' :
              pct >= 75 ? 'bg-gradient-to-r from-emerald-400 to-emerald-500' :
              pct >= 40 ? 'bg-gradient-to-r from-sky-400 to-sky-500' :
              'bg-gradient-to-r from-gray-300 to-gray-400'
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="flex gap-3 mb-6 text-[13px]">
        <span className="text-gray-500 font-medium">
          <span className="font-bold text-gray-700">{totalT}</span> total
        </span>
        <span className="text-gray-500 font-medium">
          <span className="font-bold text-emerald-600">{doneT}</span> done
        </span>
        {inProgressT > 0 && (
          <span className="text-gray-500 font-medium">
            <span className="font-bold text-sky-600">{inProgressT}</span> active
          </span>
        )}
        {overdueT > 0 && (
          <span className="text-gray-500 font-medium">
            <span className="font-bold text-red-500">{overdueT}</span> overdue
          </span>
        )}
      </div>

      {/* Footer */}
      <div className="flex justify-between pt-4 border-t border-surface-200 mt-auto">
        <span className="text-[13px] text-gray-400 font-medium">
          {formatDate(project.created_at)}
        </span>

        <div className="flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpen(project.id);
            }}
            className="inline-flex items-center justify-center h-6 px-3 text-[12px] font-semibold text-gray-500 hover:text-white hover:bg-gray-800 rounded-md transition-all duration-200"
          >
            Open
          </button>

          {isAdmin && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(project.id);
              }}
              className="inline-flex items-center justify-center w-6 h-6 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-all duration-200"
              title="Delete project"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}