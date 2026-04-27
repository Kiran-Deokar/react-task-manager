import { Sidebar } from "../ui/Sidebar";


export function AppLayout({ children }) {
  return (
    <div className="min-h-screen bg-surface-50">
      <Sidebar />
      {/* Main content area with padding to avoid sidebar overlap */}
      <main className="md:ml-64 p-6 lg:p-8 transition-all duration-300">
        {children}
      </main>
    </div>
  );
}