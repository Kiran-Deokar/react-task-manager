import { apiClient } from './apiClient.js';

export const projectService = {
  async list() {
    const response = await apiClient.get('/projects');

    return response.data.data.map(p => ({
      id: p.project_id,
      name: p.name,
      description: p.description,
      created_at: p.created_at,
      tasks_count: p.tasks_count ?? 0,
      completed_tasks_count: p.completed_tasks_count ?? 0,
      overdue_tasks_count: p.overdue_tasks_count ?? 0,
      status: p.progress_percentage === 100 ? 'completed' : 'active'
    }));
  },
  async get(id) {
    const response = await apiClient.get(`/projects/${id}`);
    const project = response.data.data;
    if (!project) throw new Error('Project not found');
    console.log('GET PROJECT RESPONSE:', project);
    return {
      ...project,
      id: project.project_id,
      status: project.progress_percentage === 100 ? 'completed' : 'active'
    };
  },
  
  async getDashboardData() {
    const response = await apiClient.get('/dashboard');

    return response.data.data;
  }
,
  async create(data) {
    const response = await apiClient.post('/projects', data);
    const p = response.data.data;

    return {
      id: p.project_id,
      name: p.name,
      description: p.description,
      created_at: p.created_at,
      tasks_count: 0,
      completed_tasks_count: 0,
      overdue_tasks_count: 0,
      status: 'active'
    };
  },
  async delete(id) {
    await apiClient.delete(`/projects/${id}`);
  },
};