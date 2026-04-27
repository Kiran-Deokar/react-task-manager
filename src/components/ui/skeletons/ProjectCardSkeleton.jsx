export function ProjectCardSkeleton() {
  return (
    <div className="bg-white rounded-3xl border border-surface-200 shadow-card p-6 animate-pulse flex flex-col">

      {/* Header */}
      <div className="flex justify-between mb-4">
        <div className="flex-1">
          <div className="h-4 bg-surface-200 rounded w-3/4 mb-2"></div>
          <div className="h-3 bg-surface-200 rounded w-full"></div>
        </div>
        <div className="h-5 w-16 bg-surface-200 rounded-full ml-2"></div>
      </div>

      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <div className="h-3 w-20 bg-surface-200 rounded"></div>
          <div className="h-3 w-10 bg-surface-200 rounded"></div>
        </div>
        <div className="h-2.5 bg-surface-200 rounded"></div>
      </div>

      {/* Stats */}
      <div className="flex gap-3 mb-6">
        <div className="h-3 w-16 bg-surface-200 rounded"></div>
        <div className="h-3 w-12 bg-surface-200 rounded"></div>
        <div className="h-3 w-12 bg-surface-200 rounded"></div>
      </div>

      {/* Footer */}
      <div className="flex justify-between pt-4 border-t">
        <div className="h-3 w-20 bg-surface-200 rounded"></div>
        <div className="flex gap-2">
          <div className="h-6 w-14 bg-surface-200 rounded"></div>
          <div className="h-6 w-6 bg-surface-200 rounded"></div>
        </div>
      </div>

    </div>
  );
}