export function ProjectDetailSkeleton() {
  return (
    <div className="animate-pulse">

      {/* Breadcrumb */}
      <div className="flex gap-2 mb-6">
        <div className="h-3 w-20 bg-surface-200 rounded"></div>
        <div className="h-3 w-3 bg-surface-200 rounded"></div>
        <div className="h-3 w-32 bg-surface-200 rounded"></div>
      </div>

      {/* Header */}
      <div className="mb-8">
        <div className="h-6 w-48 bg-surface-200 rounded mb-2"></div>
        <div className="h-4 w-72 bg-surface-200 rounded"></div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 shadow-card">
            <div className="h-3 w-16 bg-surface-200 rounded mb-3"></div>
            <div className="h-6 w-10 bg-surface-200 rounded"></div>
          </div>
        ))}
      </div>

      {/* Progress */}
      <div className="bg-white rounded-3xl p-8 mb-8 shadow-card">
        <div className="flex justify-between mb-3">
          <div className="h-4 w-32 bg-surface-200 rounded"></div>
          <div className="h-4 w-10 bg-surface-200 rounded"></div>
        </div>
        <div className="h-3 bg-surface-200 rounded"></div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-8 w-20 bg-surface-200 rounded-xl"></div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl shadow-card overflow-hidden">

        {/* Header */}
        <div className="grid grid-cols-12 px-8 py-4 bg-surface-50">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-3 bg-surface-200 rounded col-span-2"></div>
          ))}
        </div>

        {/* Rows */}
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="grid grid-cols-12 px-8 py-5">
            <div className="col-span-5">
              <div className="h-4 w-40 bg-surface-200 rounded mb-2"></div>
              <div className="h-3 w-32 bg-surface-200 rounded"></div>
            </div>
            <div className="col-span-2">
              <div className="h-6 w-16 bg-surface-200 rounded"></div>
            </div>
            <div className="col-span-2">
              <div className="h-6 w-16 bg-surface-200 rounded"></div>
            </div>
            <div className="col-span-2">
              <div className="h-4 w-20 bg-surface-200 rounded"></div>
            </div>
            <div className="col-span-1 flex justify-end">
              <div className="h-6 w-6 bg-surface-200 rounded"></div>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}