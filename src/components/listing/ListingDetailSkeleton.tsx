export default function ListingDetailSkeleton() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 animate-pulse">
      {/* Back link placeholder */}
      <div className="h-4 bg-gray-200 rounded w-32 mb-6" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: image + details */}
        <div className="space-y-4">
          <div className="aspect-square max-w-lg mx-auto bg-gray-200 rounded-xl" />
          <div className="h-8 bg-gray-200 rounded w-3/4" />
          <div className="h-10 bg-gray-200 rounded w-1/3" />
          <div className="h-6 bg-gray-200 rounded w-1/4" />
          <div className="space-y-2 mt-4">
            <div className="h-4 bg-gray-200 rounded w-full" />
            <div className="h-4 bg-gray-200 rounded w-5/6" />
            <div className="h-4 bg-gray-200 rounded w-4/5" />
          </div>
        </div>

        {/* Right: seller info */}
        <div className="space-y-4">
          <div className="bg-surface border border-border-color rounded-xl p-6 space-y-4">
            <div className="h-5 bg-gray-200 rounded w-1/2" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-200 rounded-full" />
              <div className="space-y-1 flex-1">
                <div className="h-4 bg-gray-200 rounded w-1/2" />
                <div className="h-3 bg-gray-200 rounded w-1/4" />
              </div>
            </div>
            <div className="h-4 bg-gray-200 rounded w-2/3" />
            <div className="h-4 bg-gray-200 rounded w-1/2" />
          </div>
          <div className="h-12 bg-gray-200 rounded-lg w-full" />
        </div>
      </div>
    </div>
  );
}
