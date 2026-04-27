export function ProjectStatsGrid({ total, todo, inProgress, done, overdue }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
      <StatCard 
        label="Total Tasks" 
        value={total} 
        bg="bg-gray-50" 
        icon={<svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" /></svg>} 
      />
      <StatCard 
        label="To Do" 
        value={todo} 
        bg="bg-slate-50" 
        icon={<svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} 
      />
      <StatCard 
        label="In Progress" 
        value={inProgress} 
        color="text-sky-600" 
        bg="bg-sky-50" 
        icon={<svg className="w-5 h-5 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" /></svg>} 
      />
      <StatCard 
        label="Done" 
        value={done} 
        color="text-emerald-600" 
        bg="bg-emerald-50" 
        icon={<svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} 
      />
      <StatCard 
        label="Overdue" 
        value={overdue} 
        color={overdue > 0 ? 'text-red-500' : 'text-gray-400'} 
        bg={overdue > 0 ? 'bg-red-50' : 'bg-gray-50'} 
        icon={<svg className={`w-5 h-5 ${overdue > 0 ? 'text-red-400' : 'text-gray-300'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" /></svg>} 
      />
    </div>
  );
}

function StatCard({ label, value, color = "text-gray-900", bg, icon }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className={`flex items-center justify-center w-10 h-10 rounded-xl ${bg}`}>
          {icon}
        </div>
        <div>
          <p className={`text-2xl font-bold tabular-nums ${color}`}>{value}</p>
          <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">{label}</p>
        </div>
      </div>
    </div>
  );
}