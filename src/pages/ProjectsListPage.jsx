import { useState, useEffect } from 'react';

import { useAuth } from '../contexts/AuthContext.jsx';
import { useRouter } from '../hooks/useRouter.js';
import { useToast } from '../contexts/ToastContext.jsx';
import { useApi } from '../hooks/useApi.js';
import { projectService } from '../services/projectService.js';

import { AppLayout } from '../components/layout/AppLayout.jsx';
import { EmptyState } from '../components/ui/EmptyState.jsx';
import { CreateProjectModal } from '../components/CreateProjectModal.jsx';
import { ProjectListSkeleton } from '../components/ui/skeletons/ProjectListSkeleton.jsx';
import { ProjectCard } from '../components/ProjectCard.jsx';

export function ProjectsListPage() {
  const { user } = useAuth();
  const { navigate } = useRouter();
  const { addToast } = useToast();

  const isAdmin = user?.role === 'admin';

  const {
    data: projects = [],
    loading,
    refetch
  } = useApi(projectService.list, []);

  const [showCreateModal, setShowCreateModal] = useState(false);

  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);

  useEffect(() => {
    if (!loading) {
      setHasLoadedOnce(true);
    }
  }, [loading]);

  const handleDelete = async (id) => {
    try {
      await projectService.delete(id);
      addToast('Project deleted successfully', 'success');
      refetch();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleCreated = () => {
    setShowCreateModal(false);
    addToast('Project created successfully', 'success');
    refetch();
  };

  const handleOpen = (id) => {
    navigate('/projects/' + id);
  };

 return (
  <AppLayout>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Projects
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Manage and track all your projects in one place
          </p>
        </div>

        {isAdmin && (
          <button
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-900 hover:bg-gray-800 text-white text-sm font-semibold rounded-xl shadow-sm hover:shadow-md transition-all duration-200 active:scale-[0.98]"
          >
            New Project
          </button>
        )}
      </div>

      {/* ✅ Content area (fixed) */}
      {!hasLoadedOnce ? (
        <ProjectListSkeleton />
      ) : projects.length === 0 ? (
        <div className="mt-12">
          <EmptyState
            title="No projects yet"
            description="Get started by creating your first project."
            action={
              isAdmin && (
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-900 hover:bg-gray-800 text-white text-sm font-semibold rounded-xl"
                >
                  Create Project
                </button>
              )
            }
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {projects.map(project => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={handleOpen}
              onDelete={handleDelete}
              isAdmin={isAdmin}
            />
          ))}
        </div>
      )}
    </div>

    {/* Modal */}
    <CreateProjectModal
      isOpen={showCreateModal}
      onClose={() => setShowCreateModal(false)}
      onCreated={handleCreated}
    />
  </AppLayout>
);
}