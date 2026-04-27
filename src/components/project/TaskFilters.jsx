const statusLabels = {
  ALL: 'All Tasks',
  TODO: 'To Do',
  IN_PROGRESS: 'In Progress',
  DONE: 'Done',
  OVERDUE: 'Overdue'
};

export function TaskFilters({ statusFilter, setStatusFilter }) {
  return (
    <div className="flex items-center gap-2 px-6 py-4 border-b border-gray-100 bg-gray-50/50 overflow-x-auto">
      {Object.keys(statusLabels).map((s) => (
        <button
          key={s}
          onClick={() => setStatusFilter(s)}
          className={`px-4 py-2 text-[13px] font-medium rounded-lg whitespace-nowrap transition-all duration-200 ${
            statusFilter === s
              ? 'bg-gray-900 text-white shadow-sm'
              : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
          }`}
        >
          {statusLabels[s]}
        </button>
      ))}
    </div>
  );
}