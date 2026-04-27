import { useAuth } from './contexts/AuthContext.jsx';
import { useRouter } from './hooks/useRouter.js';
import { LoginPage } from './pages/LoginPage.jsx';
import { DashboardPage } from './pages/DashboardPage.jsx';
import { ProjectsListPage } from './pages/ProjectsListPage.jsx';
import { ProjectDetailPage } from './pages/ProjectDetailPage.jsx';
import { AppLayout } from './components/layout/AppLayout.jsx';
import { EmptyState } from './components/ui/EmptyState.jsx';
import { Button } from './components/ui/Button.jsx';
import '@fortawesome/fontawesome-free/css/all.min.css';

function App() {
  const { isAuthenticated } = useAuth();
  const { route, params } = useRouter();

  if (!isAuthenticated && route !== '/login') {
    window.location.hash = '/login';
    return null;
  }
  if (isAuthenticated && route === '/login') {
    window.location.hash = '/dashboard';
    return null;
  }

  if (route === '/login') return <LoginPage />;
  if (route === '/dashboard') return <DashboardPage />;
  if (route === '/projects') return <ProjectsListPage />;
  if (params.base === '/projects' && params.id && !params.sub) {
    return <ProjectDetailPage projectId={params.id} />;
  }

  return <AppLayout>
    <EmptyState icon="fa-compass" title="Page not found" description="The page you're looking for doesn't exist"
      action={<Button variant="gradient" onClick={() => { window.location.hash = '/dashboard'; }}><i className="fa-solid fa-house mr-2"></i> Go to Dashboard</Button>}
    />
  </AppLayout>;
}

export default App;