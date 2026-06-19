interface ContactInfoCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export default function ContactInfoCard({
  icon,
  title,
  description,
}: ContactInfoCardProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-6">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 text-zinc-950">
        {icon}
      </div>
      <h3 className="text-base font-semibold text-zinc-950">{title}</h3>
      <p className="text-sm leading-6 text-zinc-600">{description}</p>
    </div>
  );
}
