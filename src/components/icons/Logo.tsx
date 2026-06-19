export default function Logo({ className }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xl font-bold tracking-tight text-slate-900 ${className ?? ""}`}
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-sm text-white">
        3
      </span>
      ribe
    </span>
  );
}
