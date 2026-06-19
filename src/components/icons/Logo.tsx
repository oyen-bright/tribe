type LogoProps = {
  light?: boolean;
  className?: string;
};

export default function Logo({ light, className }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-sky-300 via-fuchsia-400 to-pink-400">
        <span className="absolute inset-0.5 rounded-full bg-gradient-to-tr from-indigo-500 via-fuchsia-400 to-pink-300 opacity-90" />
      </span>
      <span
        className={`text-xl font-bold tracking-tight ${
          light ? "text-white" : "text-[#190a33]"
        }`}
      >
        3ribe
      </span>
    </span>
  );
}
