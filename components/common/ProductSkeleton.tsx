export default function ProductSkeleton() {
  return (
    <div className="h-full bg-white rounded-lg border p-4">
      <div className="w-full h-64 bg-gray-200 animate-pulse rounded" />
      <div className="mt-4 space-y-3">
        <div className="h-4 bg-gray-200 animate-pulse rounded" />
        <div className="h-4 bg-gray-200 animate-pulse rounded w-3/4" />
        <div className="h-10 bg-gray-200 animate-pulse rounded" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductSkeleton key={i} />
      ))}
    </div>
  );
}
