import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useRouter } from '../hooks/useRouter.js';
import { useToast } from '../contexts/ToastContext.jsx';
import { useApi } from '../hooks/useApi.js';
import { projectService } from '../services/projectService.js';
import { taskService } from '../services/taskService.js';
import { checkOverdueStatuses } from '../lib/utils.js';

import { AppLayout } from '../components/layout/AppLayout.jsx';
import { Button } from '../components/ui/Button.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';
import { CreateTaskModal } from '../components/CreateTaskModal.jsx';
import { ProjectDetailSkeleton } from '../components/ui/skeletons/ProjectDetailSkeleton.jsx';

// Extracted Components
import { ProjectStatsGrid } from '../components/project/ProjectStatsGrid.jsx';
import { ProjectProgressCard } from '../components/project/ProjectProgressCard.jsx';
import { TaskList } from '../components/project/TaskList.jsx';

export function ProjectDetailPage({ projectId }) {
  const { user } = useAuth();
  const { navigate } = useRouter();
  const { addToast } = useToast();

  const isAdmin = user?.role === 'admin';
  const pid = parseInt(projectId);

  const { data: project, loading } = useApi(
    () => projectService.get(pid),
    [pid]
  );

  const [tasksState, setTasksState] = useState([]);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [showCreateTask, setShowCreateTask] = useState(false);

  useEffect(() => {
    if (project?.tasks) {
      setTasksState(project.tasks);
    }
  }, [project]);

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      const updated = await taskService.changeStatus(taskId, newStatus);
      setTasksState((prev) =>
        prev.map((t) => (t.task_id === taskId ? updated : t))
      );
      addToast('Status updated', 'success');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await taskService.delete(taskId);
      setTasksState((prev) => prev.filter((t) => t.task_id !== taskId));
      addToast('Task deleted', 'success');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  if (loading) {
    return (
      <AppLayout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <ProjectDetailSkeleton />
        </div>
      </AppLayout>
    );
  }

  if (!project) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <EmptyState
            icon="fa-circle-exclamation"
            title="Project not found"
            description="This project may have been deleted or moved."
            action={
              <Button onClick={() => navigate('/projects')} variant="secondary">
                Back to Projects
              </Button>
            }
          />
        </div>
      </AppLayout>
    );
  }

  // Data Normalization & Calculations
  const tasks = (tasksState || []).map((t) => ({
    id: t.task_id,
    title: t.title,
    description: t.description,
    status: (t.status || 'TODO').toUpperCase(),
    priority: (t.priority || 'MEDIUM').toUpperCase(),
    due_date: t.due_date,
    project_id: t.project_id,
    assignee: t.assignee || null
  }));

  const checkedTasks = checkOverdueStatuses(tasks);
  
  const filteredTasks =
    statusFilter === 'ALL'
      ? checkedTasks
      : checkedTasks.filter((t) => t.status === statusFilter);

  const total = checkedTasks.length;
  const done = checkedTasks.filter((t) => t.status === 'DONE').length;
  const inProgress = checkedTasks.filter((t) => t.status === 'IN_PROGRESS').length;
  const todo = checkedTasks.filter((t) => t.status === 'TODO').length;
  const overdue = checkedTasks.filter((t) => t.status === 'OVERDUE').length;

  const progress =
    project.progress_percentage ??
    (total > 0 ? Math.round((done / total) * 100) : 0);

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
          <div className="min-w-0">
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight truncate">
              {project.name}
            </h1>
            {project.description && (
              <p className="text-sm text-gray-400 mt-1 line-clamp-2">
                {project.description}
              </p>
            )}
          </div>
          
          {isAdmin && (
            <button
              onClick={() => setShowCreateTask(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-900 hover:bg-gray-800 text-white text-sm font-semibold rounded-xl shadow-sm hover:shadow-md transition-all duration-200 shrink-0 active:scale-[0.98]"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              Add Task
            </button>
          )}
        </div>

        {/* Stats Grid */}
        <div className="mb-8">
          <ProjectStatsGrid 
            total={total} 
            todo={todo} 
            inProgress={inProgress} 
            done={done} 
            overdue={overdue} 
          />
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <ProjectProgressCard progress={progress} />
        </div>

        {/* Task List (Includes Filters) */}
        <TaskList 
          tasks={filteredTasks}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          isAdmin={isAdmin}
          onStatusChange={handleStatusChange}
          onDelete={handleDeleteTask}
        />

      </div>

      <CreateTaskModal
        isOpen={showCreateTask}
        onClose={() => setShowCreateTask(false)}
        projectId={pid}
        onCreated={(task) => {
          setShowCreateTask(false);
          const normalized = {
            task_id: task.task_id,
            title: task.title,
            description: task.description,
            status: task.status,
            priority: task.priority,
            due_date: task.due_date,
            project_id: task.project_id,
            assignee: task.assignee || null
          };
          setTasksState((prev) => [normalized, ...prev]);
          addToast('Task created successfully', 'success');
        }}
      />
    </AppLayout>
  );
}