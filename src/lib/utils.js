export const mockStore = {
  nextProjectId: 5,
  nextTaskId: 16,
  tasks: [],
};

export const MOCK_USERS = [
  { id: 1, name: 'Admin User',     email: 'admin@taskflow.com',  password: 'admin123', role: 'admin' },
  { id: 2, name: 'John Developer', email: 'john@taskflow.com',   password: 'user123',  role: 'user' },
  { id: 3, name: 'Sarah Designer', email: 'sarah@taskflow.com',  password: 'user123',  role: 'user' },
  { id: 4, name: 'Mike Tester',    email: 'mike@taskflow.com',   password: 'user123',  role: 'user' },
];

export const MOCK_PROJECTS = [
  { id: 1, name: 'E-Commerce Platform',   description: 'Full-stack e-commerce with cart, payments, and product management', status: 'active',    created_at: '2025-04-01' },
  { id: 2, name: 'Mobile App Redesign',   description: 'Complete UI/UX overhaul of the mobile application',              status: 'active',    created_at: '2025-04-05' },
  { id: 3, name: 'API Gateway Service',   description: 'Microservices gateway with rate limiting and auth',               status: 'active',    created_at: '2025-04-08' },
  { id: 4, name: 'Analytics Dashboard',   description: 'Real-time analytics and reporting interface',                     status: 'completed', created_at: '2025-03-15' },
];

// Initial Seed Data
mockStore.tasks = [
  { id: 1,  project_id: 1, title: 'Setup Laravel project structure',  description: 'Initialize Laravel with proper folder structure and configs',    status: 'DONE',        priority: 'HIGH',   due_date: '2025-04-10', assigned_to: 2, created_at: '2025-04-01' },
  { id: 2,  project_id: 1, title: 'Design database schema',          description: 'Create ERD and migrate tables for products, orders, users',      status: 'DONE',        priority: 'HIGH',   due_date: '2025-04-12', assigned_to: 2, created_at: '2025-04-02' },
  { id: 3,  project_id: 1, title: 'Build user authentication',       description: 'Implement Laravel Sanctum JWT auth with registration',             status: 'IN_PROGRESS', priority: 'HIGH',   due_date: '2025-04-20', assigned_to: 2, created_at: '2025-04-05' },
  { id: 4,  project_id: 1, title: 'Create product catalog API',      description: 'CRUD endpoints for products with search and filtering',           status: 'IN_PROGRESS', priority: 'MEDIUM', due_date: '2025-04-22', assigned_to: 3, created_at: '2025-04-06' },
  { id: 5,  project_id: 1, title: 'Implement shopping cart',         description: 'Session-based cart with add, remove, update quantity',           status: 'TODO',        priority: 'MEDIUM', due_date: '2025-04-28', assigned_to: 2, created_at: '2025-04-08' },
  { id: 6,  project_id: 1, title: 'Setup payment gateway',          description: 'Integrate Stripe for processing payments',                        status: 'TODO',        priority: 'HIGH',   due_date: '2025-05-01', assigned_to: 3, created_at: '2025-04-10' },
  { id: 7,  project_id: 1, title: 'Write unit tests',               description: 'Test all critical paths with PHPUnit',                           status: 'IN_PROGRESS', priority: 'MEDIUM', due_date: '2025-04-08', assigned_to: 4, created_at: '2025-04-03' },
  { id: 8,  project_id: 2, title: 'User research and interviews',   description: 'Conduct 10 user interviews and document findings',               status: 'DONE',        priority: 'MEDIUM', due_date: '2025-04-10', assigned_to: 3, created_at: '2025-04-05' },
  { id: 9,  project_id: 2, title: 'Create wireframes',               description: 'Low-fidelity wireframes for all key screens',                    status: 'DONE',        priority: 'HIGH',   due_date: '2025-04-14', assigned_to: 3, created_at: '2025-04-07' },
  { id: 10, project_id: 2, title: 'Design high-fidelity mockups',    description: 'Pixel-perfect mockups in Figma for development handoff',          status: 'IN_PROGRESS', priority: 'HIGH',   due_date: '2025-04-22', assigned_to: 3, created_at: '2025-04-10' },
  { id: 11, project_id: 2, title: 'Build component library',        description: 'Reusable React components matching the design system',             status: 'TODO',        priority: 'MEDIUM', due_date: '2025-04-28', assigned_to: 2, created_at: '2025-04-12' },
  { id: 12, project_id: 2, title: 'Implement navigation flow',      description: 'Bottom tab navigation and screen transitions',                   status: 'IN_PROGRESS', priority: 'HIGH',   due_date: '2025-04-05', assigned_to: 2, created_at: '2025-04-08' },
  { id: 13, project_id: 3, title: 'Research gateway patterns',      description: 'Evaluate Kong, Nginx, and custom gateway approaches',              status: 'DONE',        priority: 'LOW',    due_date: '2025-04-10', assigned_to: 2, created_at: '2025-04-08' },
  { id: 14, project_id: 3, title: 'Implement rate limiting',         description: 'Token bucket algorithm with Redis backend',                        status: 'IN_PROGRESS', priority: 'HIGH',   due_date: '2025-04-25', assigned_to: 2, created_at: '2025-04-10' },
  { id: 15, project_id: 3, title: 'Setup API documentation',        description: 'OpenAPI/Swagger docs for all gateway endpoints',                 status: 'IN_PROGRESS', priority: 'MEDIUM', due_date: '2025-04-12', assigned_to: 4, created_at: '2025-04-09' },
];

export function checkOverdueStatuses(tasks) {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return tasks.map(task => {
    if (task.status === 'DONE') return task;
    const dueDate = new Date(task.due_date);
    dueDate.setHours(0, 0, 0, 0);
    if (dueDate < now) return { ...task, status: 'OVERDUE' };
    return task;
  });
}

export function getUserById(id) { return MOCK_USERS.find(u => u.id === id); }