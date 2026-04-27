import { useAuth } from '../../contexts/AuthContext.jsx';
import { useRouter } from '../../hooks/useRouter.js';

export function Sidebar() {
  const { user, logout } = useAuth();
  const { route, navigate } = useRouter();
  const navItems = [
    { path: '/dashboard', icon: 'fa-chart-pie', label: 'Dashboard' },
    { path: '/projects',  icon: 'fa-folder-open', label: 'Projects' },
  ];
  const isActive = (path) => route.startsWith(path);

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-20 lg:w-64 hidden md:flex flex-col glass border-r border-surface-200/60 z-20 transition-all duration-300">
      {/* Logo Area */}
      <div className="h-20 flex items-center justify-center lg:justify-start lg:px-6 border-b border-surface-100/50">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 shadow-soft flex items-center justify-center text-white">
          <i className="fa-solid fa-bolt text-sm"></i>
        </div>
        <span className="hidden lg:block ml-3 text-xl font-bold text-surface-900 tracking-tight">TaskFlow</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6 space-y-2">
        {navItems.map(item => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group
              ${isActive(item.path) 
                ? 'bg-primary-50 text-primary-600 shadow-card' 
                : 'text-text-muted hover:bg-white hover:text-text-main hover:shadow-card'}`}
          >
            <i className={`fa-solid ${item.icon} w-6 text-center ${isActive(item.path) ? 'text-primary-600' : 'text-text-light group-hover:text-primary-500'}`}></i>
            <span className="hidden lg:block">{item.label}</span>
            {isActive(item.path) && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-500 hidden lg:block"></span>}
          </button>
        ))}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-surface-100/50">
        <div className="flex items-center p-2 rounded-xl hover:bg-white transition-all cursor-pointer group">
          <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-bold text-sm border-2 border-white shadow-sm">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div className=" lg:flex-1 min-w-0 ml-3 flex-col justify-center">
            <div className="text-sm font-semibold text-surface-800 truncate">{user?.name || 'User'}</div>
            <div className="text-xs text-text-muted capitalize">{user?.role || 'user'}</div>
          </div>
          <button onClick={() => { logout(); navigate('/login'); }} className="ml-auto text-text-light hover:text-red-500 transition-colors p-2 rounded-lg hover:bg-red-50 lg:block hidden" title="Logout">
            <i className="fa-solid fa-right-from-bracket text-sm"></i>
          </button>
        </div>
      </div>
    </aside>
  );
}