export default function GoogleReviewsSkeleton() {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4 space-y-4 animate-pulse">
          <div className="h-4 w-40 rounded-full bg-surface-subtle" />
          <div className="h-20 w-32 rounded-2xl bg-surface-subtle" />
        </div>
        <div className="lg:col-span-8 h-72 rounded-3xl bg-surface-subtle animate-pulse" />
      </div>
    </div>
  );
}
