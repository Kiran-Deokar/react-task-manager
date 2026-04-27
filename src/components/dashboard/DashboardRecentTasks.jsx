import { Badge } from '../ui/Badge.jsx';
import { EmptyState } from '../ui/EmptyState.jsx';
import { DashboardTaskItem } from './DashboardTaskItem.jsx';

export function DashboardRecentTasks({ tasks, onViewAll }) {
  return (
    <div className="lg:col-span-2 bg-white rounded-3xl border border-surface-100 shadow-card overflow-hidden">
      <div className="px-6 py-5 border-b border-surface-100 flex items-center justify-between">
        <h2 className="text-lg font-bold text-surface-800">Recent Tasks</h2>
        <button onClick={onViewAll} className="text-sm font-semibold text-primary-600 hover:text-primary-700">
          View all
        </button>
      </div>
      
      {tasks.length === 0 ? (
        <EmptyState icon="fa-clipboard-list" title="No tasks yet" description="Tasks will appear here once created" />
      ) : (
        <div className="divide-y divide-surface-50">
          {tasks.map(task => (
            <DashboardTaskItem key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
}