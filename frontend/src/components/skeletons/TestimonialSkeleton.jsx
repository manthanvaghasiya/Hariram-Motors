export default function TestimonialSkeleton() {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-24">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 animate-pulse">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="aspect-[3/4] rounded-2xl bg-surface-subtle" />
        ))}
      </div>
    </div>
  );
}
