export function DashboardStatCard({ label, value, icon, color, bgBlob }) {
  return (
    <div className="bg-white rounded-3xl p-6 border border-surface-100 shadow-card relative overflow-hidden group hover:shadow-soft transition-all duration-300">
      {/* Background Blob */}
      <div className={`absolute right-0 top-0 w-32 h-32 ${bgBlob} rounded-full blur-2xl -mr-16 -mt-16 opacity-20 group-hover:opacity-30 transition-opacity`}></div>
      
      <div className="flex items-start justify-between mb-4 relative z-10">
        <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center text-lg shadow-sm`}>
          <i className={`fa-solid ${icon}`}></i>
        </div>
      </div>
      <div className="text-3xl font-bold text-surface-800 stat-number relative z-10">{value}</div>
      <div className="text-sm font-medium text-text-muted mt-1 relative z-10">{label}</div>
    </div>
  );
}