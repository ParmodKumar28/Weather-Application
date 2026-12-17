export default function Skeleton({ className = "" }) {
  return (
    <div
      className={`rounded-lg bg-slate-400/20 bg-gradient-to-r from-transparent via-white/80 to-transparent bg-[length:200%_100%] motion-safe:animate-shimmer ${className}`}
    />
  );
}
