export function DashboardSkeleton() {
  return (
    <div className="page-enter max-w-7xl mx-auto">
      {/* Header Skeleton */}
      <div className="mb-8">
        <div className="h-8 w-48 bg-surface-200 rounded-lg animate-pulse mb-2" />
        <div className="h-4 w-72 bg-surface-200 rounded-lg animate-pulse" />
      </div>

      {/* Stat Cards Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white rounded-3xl p-6 border border-surface-100 shadow-card relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-surface-200 animate-pulse mb-4" />
            <div className="w-16 h-8 bg-surface-200 rounded-lg animate-pulse mb-2" />
            <div className="w-24 h-4 bg-surface-200 rounded-lg animate-pulse" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Tasks Skeleton */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-surface-100 shadow-card overflow-hidden">
          <div className="px-6 py-5 border-b border-surface-100 flex items-center justify-between">
            <div className="h-5 w-32 bg-surface-200 rounded-lg animate-pulse" />
            <div className="h-4 w-16 bg-surface-200 rounded-lg animate-pulse" />
          </div>
          <div className="divide-y divide-surface-50">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center gap-4 px-6 py-4">
                <div className="flex-1 min-w-0">
                  <div className="h-4 w-3/4 bg-surface-200 rounded animate-pulse mb-2" />
                  <div className="h-3 w-1/3 bg-surface-200 rounded animate-pulse" />
                </div>
                <div className="h-6 w-20 bg-surface-200 rounded-full animate-pulse shrink-0" />
                <div className="w-8 h-8 rounded-full bg-surface-200 animate-pulse shrink-0" />
              </div>
            ))}
          </div>
        </div>

        {/* Progress Skeleton */}
        <div className="bg-white rounded-3xl border border-surface-100 shadow-card overflow-hidden">
          <div className="px-6 py-5 border-b border-surface-100">
            <div className="h-5 w-24 bg-surface-200 rounded-lg animate-pulse" />
          </div>
          <div className="p-6 space-y-6">
            {[...Array(4)].map((_, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-2">
                  <div className="h-4 w-2/3 bg-surface-200 rounded animate-pulse" />
                  <div className="h-4 w-8 bg-surface-200 rounded animate-pulse" />
                </div>
                <div className="h-2 w-full bg-surface-200 rounded-full animate-pulse" />
                <div className="h-3 w-16 bg-surface-200 rounded animate-pulse mt-2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}