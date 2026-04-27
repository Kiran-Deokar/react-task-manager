import { useRouter } from '../../hooks/useRouter.js';
import { Badge } from '../ui/Badge.jsx';

export function DashboardTaskItem({ task }) {
  const { navigate } = useRouter();

  return (
    <div 
      className="flex items-center gap-4 px-6 py-4 hover:bg-surface-50 transition-colors cursor-pointer group" 
      onClick={() => navigate('/projects/' + task.project_id)}
    >
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-surface-700 group-hover:text-primary-600 transition-colors truncate">
          {task.title}
        </div>
        <div className="text-xs text-text-muted mt-0.5">{task.projectName}</div>
      </div>
      
      <Badge status={task.status} />
      
      <div 
        className="w-8 h-8 rounded-full bg-surface-100 text-surface-600 flex items-center justify-center text-xs font-bold flex-shrink-0 border border-white" 
        title={task.assignee_name || 'Unassigned'}
      >
        {task.assignee_name?.charAt(0)?.toUpperCase() || '?'}
      </div>
    </div>
  );
}