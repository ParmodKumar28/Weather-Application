import Skeleton from "../layout/Skeleton";

const range = (length) => Array.from({ length }, (_, i) => i);

export default function ForecastSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-3" role="status" aria-label="Loading weather">
      <div className="card p-6 sm:p-8">
        <Skeleton className="h-4 w-36" />
        <Skeleton className="mt-4 h-20 w-40 sm:h-24" />
        <Skeleton className="mt-4 h-6 w-32" />
        <Skeleton className="mt-3 h-4 w-64 max-w-full" />
      </div>

      <div className="card min-w-0 overflow-hidden p-5">
        <Skeleton className="h-5 w-32" />
        <div className="mt-4 flex gap-3">
          {range(14).map((i) => (
            <Skeleton key={i} className="h-24 w-16 shrink-0 rounded-2xl" />
          ))}
        </div>
      </div>

      <div className="grid gap-3 lg:grid-cols-[3fr_2fr]">
        <div className="card space-y-5 p-5">
          <Skeleton className="h-5 w-32" />
          {range(7).map((i) => (
            <Skeleton key={i} className="h-5" />
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3">
          {range(8).map((i) => (
            <div key={i} className="card p-4">
              <Skeleton className="h-6 w-20" />
              <Skeleton className="mt-3 h-6 w-16" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
