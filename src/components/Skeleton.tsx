export function Skeleton({
  className = "",
}: {
  className?: string;
}) {
  return <div className={`skeleton ${className}`} aria-hidden />;
}

export function ProjectCardSkeleton() {
  return (
    <div className="site-grid items-center">
      <Skeleton className="col-span-12 aspect-[16/10] lg:col-span-7" />
      <div className="col-span-12 space-y-3 lg:col-span-5">
        <Skeleton className="h-5 w-20" />
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-10 w-32" />
      </div>
    </div>
  );
}
