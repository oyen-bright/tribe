const countries = [
  { name: "Indonesia (HQ)", flag: "🇮🇩", phone: "+62 123 456 7890" },
  { name: "United States", flag: "🇺🇸", phone: "+1 123 456 7890" },
  { name: "United Kingdom", flag: "🇬🇧", phone: "+44 123 456 7890" },
  { name: "Germany", flag: "🇩🇪", phone: "+49 123 456 7890" },
  { name: "France", flag: "🇫🇷", phone: "+33 123 456 7890" },
  { name: "Portugal", flag: "🇵🇹", phone: "+351 123 456 7890" },
  { name: "Spain", flag: "🇪🇸", phone: "+34 123 456 7890" },
  { name: "Sweden", flag: "🇸🇪", phone: "+46 123 456 7890" },
  { name: "Denmark", flag: "🇩🇰", phone: "+45 123 456 7890" },
  { name: "Belgium", flag: "🇧🇪", phone: "+32 123 456 7890" },
  { name: "Austria", flag: "🇦🇹", phone: "+43 123 456 7890" },
  { name: "China", flag: "🇨🇳", phone: "+86 123 456 7890" },
  { name: "Netherlands", flag: "🇳🇱", phone: "+31 123 456 7890" },
  { name: "Japan", flag: "🇯🇵", phone: "+81 123 456 7890" },
  { name: "Singapore", flag: "🇸🇬", phone: "+65 123 456 7890" },
  { name: "Australia", flag: "🇦🇺", phone: "+61 123 456 7890" },
  { name: "Brazil", flag: "🇧🇷", phone: "+55 123 456 7890" },
  { name: "Canada", flag: "🇨🇦", phone: "+1 123 456 7890" },
  { name: "United Arab Emirates", flag: "🇦🇪", phone: "+971 123 456 7890" },
  { name: "South Korea", flag: "🇰🇷", phone: "+82 123 456 7890" },
];

export default function PhoneSupportGrid() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <h2 className="text-center text-3xl font-semibold tracking-tight text-[#190a33] sm:text-4xl">
          Contact sales by phone
        </h2>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
          {countries.map((country) => (
            <div key={country.name} className="rounded-xl bg-[#f4f3f7] p-4">
              <p className="flex items-center gap-2 text-sm font-medium text-[#190a33]">
                <span className="text-base">{country.flag}</span>
                {country.name}
              </p>
              <p className="mt-1 text-sm text-[#190a33]/50 underline">
                {country.phone}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
