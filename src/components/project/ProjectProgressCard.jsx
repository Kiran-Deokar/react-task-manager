import { ProgressBar } from '../ui/ProgressBar.jsx';

export function ProjectProgressCard({ progress }) {
  return (
    <div className="bg-white rounded-2xl border border-surface-200 shadow-card p-6">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-semibold text-gray-700">Overall Progress</span>
        <span className={`text-lg font-bold tabular-nums ${progress === 100 ? 'text-emerald-600' : 'text-gray-900'}`}>
          {progress}%
        </span>
      </div>
      <ProgressBar value={progress} />
    </div>
  );
}