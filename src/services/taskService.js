import { apiClient } from './apiClient.js';

export const taskService = {
  // ✅ Create Task
  async create(projectId, data) {
  const response = await apiClient.post('/tasks', {
    title: data.title,
    description: data.description || '',
    project_id: projectId,
    assigned_to_user_id: data.assigned_to_user_id,
    priority: data.priority,
    due_date: data.due_date,
  });

  const res = response.data ?? response;

  if (!res.success) {
    throw new Error(res.message || 'Failed to create task');
  }
  return res;
},

  // ✅ Update Full Task (optional)
  async update(taskId, data) {
    const response = await apiClient.put(`/tasks/${taskId}`, data);

    if (!response.ok) {
      throw new Error(response.data?.message || 'Failed to update task');
    }

    return response.data.data;
  },

  async changeStatus(taskId, newStatus) {
    const response = await apiClient.put(`/tasks/${taskId}/status`, {
      status: newStatus,
    });

    if (!response.ok) {
      throw new Error(response.data?.message || 'Failed to update status');
    }

    return response.data.data;
  },

  // ✅ Delete Task
  async delete(taskId) {
    const response = await apiClient.delete(`/tasks/${taskId}`);

    if (!response.ok) {
      throw new Error(response.data?.message || 'Failed to delete task');
    }

    return true;
  },
  canTransition(task, newStatus, userRole) {
    if (task.status === 'OVERDUE') {
      if (newStatus === 'DONE' && userRole === 'admin') {
        return { allowed: true };
      }

      if (newStatus === 'DONE') {
        return {
          allowed: false,
          reason: 'Only admins can close overdue tasks',
        };
      }

      return {
        allowed: false,
        reason: 'Overdue tasks cannot move back to In Progress',
      };
    }

    const transitions = {
      TODO: ['IN_PROGRESS'],
      IN_PROGRESS: ['DONE'],
      DONE: [],
    };

    if (transitions[task.status]?.includes(newStatus)) {
      return { allowed: true };
    }

    return {
      allowed: false,
      reason: `Cannot move from ${task.status} to ${newStatus}`,
    };
  },

};