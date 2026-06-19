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
    <div className="flex flex-col gap-3 rounded-2xl bg-white/5 p-6">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ec4ea0]/15 text-[#ec4ea0]">
        {icon}
      </div>
      <h3 className="text-base font-semibold text-white">{title}</h3>
      <p className="text-sm leading-6 text-white/55">{description}</p>
    </div>
  );
}
