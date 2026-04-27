import { EmptyState } from '../ui/EmptyState.jsx';
import { TaskListItem } from './TaskListItem.jsx';
import { TaskFilters } from './TaskFilters.jsx';

export function TaskList({ tasks, statusFilter, setStatusFilter, isAdmin, onStatusChange, onDelete }) {
  return (
    <div className="bg-white rounded-2xl border border-surface-200 shadow-card overflow-hidden">
      <TaskFilters 
        statusFilter={statusFilter} 
        setStatusFilter={setStatusFilter} 
      />

      <div className="divide-y divide-gray-50">
        {tasks.length === 0 ? (
          <div className="py-16">
            <EmptyState 
              title="No tasks found" 
              description={
                statusFilter !== 'ALL' 
                  ? `No tasks match the "${statusFilter.replace('_', ' ')}" filter.` 
                  : "Create your first task to get started."
              } 
            />
          </div>
        ) : (
          tasks.map((task) => (
            <TaskListItem
              key={task.id}
              task={task}
              isAdmin={isAdmin}
              onStatusChange={onStatusChange}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}