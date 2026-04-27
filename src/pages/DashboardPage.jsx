import { useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useRouter } from '../hooks/useRouter.js';
import { useApi } from '../hooks/useApi.js';
import { useCountUp } from '../hooks/useCountUp.js';
import { projectService } from '../services/projectService.js';

import { AppLayout } from '../components/layout/AppLayout.jsx';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { DashboardSkeleton } from '../components/ui/skeletons/DashboardSkeleton.jsx';

// Extracted Components
import { DashboardStatCard } from '../components/dashboard/DashboardStatCard.jsx';
import { DashboardRecentTasks } from '../components/dashboard/DashboardRecentTasks.jsx';
import { DashboardProjectProgress } from '../components/dashboard/DashboardProjectProgress.jsx';

export function DashboardPage() {
  const { user } = useAuth();
  const { navigate } = useRouter();

  const { data: dashboardData, loading } = useApi(
    () => projectService.getDashboardData(),
    []
  );

  const total = useCountUp(dashboardData?.stats?.total || 0);
  const active = useCountUp(dashboardData?.stats?.active || 0);
  const done = useCountUp(dashboardData?.stats?.done || 0);
  const overdue = useCountUp(dashboardData?.stats?.overdue || 0);

  const recentTasks = useMemo(() => {
    if (!dashboardData?.recent_tasks) return [];
    return dashboardData.recent_tasks.map(task => ({
      ...task,
      status: (task.status || 'TODO').toUpperCase() 
    }));
  }, [dashboardData]);

  const projects = dashboardData?.projects || [];

  const statCards = [
    { label: 'Total Tasks', value: total, icon: 'fa-list-check', color: 'bg-primary-50 text-primary-600', bgBlob: 'bg-primary-100' },
    { label: 'In Progress', value: active, icon: 'fa-spinner', color: 'bg-accent-50 text-accent-600', bgBlob: 'bg-accent-100' },
    { label: 'Completed', value: done, icon: 'fa-circle-check', color: 'bg-emerald-50 text-emerald-600', bgBlob: 'bg-emerald-100' },
    { label: 'Overdue', value: overdue, icon: 'fa-clock', color: 'bg-red-50 text-red-600', bgBlob: 'bg-red-100' },
  ];

  if (loading) {
    return (
      <AppLayout>
        <DashboardSkeleton />
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="page-enter max-w-7xl mx-auto">
        <PageHeader title={`Hello, ${user?.name?.split(' ')[0]} 👋`} subtitle="Here is an overview of your projects." />

        {/* Stat Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((card, i) => (
            <DashboardStatCard key={i} {...card} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <DashboardRecentTasks 
            tasks={recentTasks} 
            onViewAll={() => navigate('/projects')} 
          />
          
          <DashboardProjectProgress 
            projects={projects} 
          />
        </div>
      </div>
    </AppLayout>
  );
}