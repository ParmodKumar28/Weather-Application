import Skeleton from "../layout/Skeleton";

const PLACEHOLDERS = Array.from({ length: 9 }, (_, i) => i);

export default function CityResultsSkeleton({ viewMode }) {
  if (viewMode === "table") {
    return (
      <div className="card space-y-5 p-5" role="status" aria-label="Loading cities">
        {PLACEHOLDERS.map((i) => (
          <Skeleton key={i} className="h-5" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Loading cities">
      {PLACEHOLDERS.map((i) => (
        <div key={i} className="card p-5 backdrop-blur-none">
          <Skeleton className="h-5 w-1/2" />
          <Skeleton className="mt-2 h-4 w-1/3" />
          <Skeleton className="mt-4 h-4 w-2/3" />
        </div>
      ))}
    </div>
  );
}
