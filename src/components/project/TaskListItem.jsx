import { Badge } from '../ui/Badge.jsx';
import { StatusTransitionButton } from '../ui/StatusTransitionButton.jsx';

const priorityColors = {
  LOW: 'bg-gray-300',
  MEDIUM: 'bg-sky-400',
  HIGH: 'bg-amber-400',
  URGENT: 'bg-red-500',
};

export function TaskListItem({ task, isAdmin, onStatusChange, onDelete }) {
  return (
    <div className="group flex items-center justify-between gap-4 p-4 sm:p-5 hover:bg-gray-50/80 transition-colors duration-150">
      {/* Left Content */}
      <div className="flex items-start gap-3 min-w-0 flex-1">
        <span className={`mt-1.5 w-2.5 h-2.5 rounded-full shrink-0 ${priorityColors[task.priority] || 'bg-gray-300'}`} />
        
        <div className="min-w-0 flex-1">
          <h4 className="text-sm font-semibold text-gray-800 truncate group-hover:text-gray-900 transition-colors">
            {task.title}
          </h4>
          <div className="flex items-center gap-3 mt-1 text-[12px] text-gray-400">
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
              {task.assignee?.name || 'Unassigned'}
            </span>
            {task.due_date && (
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                </svg>
                {new Date(task.due_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <div className="hidden sm:flex items-center gap-2">
          <Badge status={task.status} />
          <Badge priority={task.priority} />
        </div>
        
        <StatusTransitionButton
          task={task}
          userRole={'admin'} // Can be passed via props if needed
          onStatusChange={(status) => onStatusChange(task.id, status)}
        />

        {isAdmin && (
          <button
            onClick={() => onDelete(task.id)}
            className="inline-flex items-center justify-center w-8 h-8 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200"
            title="Delete task"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}