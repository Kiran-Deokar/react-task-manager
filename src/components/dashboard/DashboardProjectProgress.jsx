import { EmptyState } from '../ui/EmptyState.jsx';
import { DashboardProgressItem } from './DashboardProgressItem.jsx';

export function DashboardProjectProgress({ projects }) {
  return (
    <div className="bg-white rounded-3xl border border-surface-100 shadow-card overflow-hidden">
      <div className="px-6 py-5 border-b border-surface-100">
        <h2 className="text-lg font-bold text-surface-800">Progress</h2>
      </div>
      <div className="p-6 space-y-6">
        {projects.length === 0 ? (
          <EmptyState icon="fa-folder-open" title="No projects" description="Create your first project to get started" />
        ) : (
          projects.map(project => (
            <DashboardProgressItem key={project.project_id} project={project} />
          ))
        )}
      </div>
    </div>
  );
}