import { useRouter } from '../../hooks/useRouter.js';
import { ProgressBar } from '../ui/ProgressBar.jsx';

export function DashboardProgressItem({ project }) {
  const { navigate } = useRouter();
  
  const pct = project.progress_percentage || 0;
  const totalTasks = project.tasks_count || 0;
  const doneTasks = project.completed_tasks_count || 0;

  return (
    <div 
      className="group cursor-pointer" 
      onClick={() => navigate('/projects/' + project.project_id)}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-semibold text-surface-700 group-hover:text-primary-600 transition-colors truncate pr-2">
          {project.name}
        </span>
        <span className="text-xs font-bold text-text-muted whitespace-nowrap">{pct}%</span>
      </div>
      <ProgressBar 
        value={pct} 
        color={pct === 100 ? 'bg-emerald-500' : 'bg-primary-500'} 
        className="h-2 rounded-full" 
      />
      <div className="text-xs text-text-muted mt-1">
        {doneTasks}/{totalTasks} tasks done
      </div>
    </div>
  );
}