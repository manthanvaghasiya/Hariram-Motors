export default function CarGridSkeleton() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5 md:gap-6">
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="overflow-hidden rounded-2xl border border-line bg-surface-elevated animate-pulse"
        >
          <div className="aspect-[3/4] bg-surface-subtle" />
          <div className="p-4 md:p-5 space-y-3">
            <div className="h-4 w-3/4 rounded-full bg-surface-subtle" />
            <div className="h-3 w-1/2 rounded-full bg-surface-subtle" />
            <div className="pt-3 border-t border-line flex items-center justify-between">
              <div className="h-5 w-24 rounded-full bg-surface-subtle" />
            </div>
            <div className="h-9 w-full rounded-full bg-surface-subtle" />
          </div>
        </div>
      ))}
    </div>
  );
}
