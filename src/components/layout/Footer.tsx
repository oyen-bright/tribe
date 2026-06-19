import Link from "next/link";
import Logo from "@/components/icons/Logo";

type FooterColumn = {
  title: string;
  links: { label: string; href: string; badge?: string }[];
};

const columns: FooterColumn[] = [
  {
    title: "Products",
    links: [
      { label: "For Personal", href: "/personal" },
      { label: "For Businesses", href: "/business" },
      { label: "Multi-currency account", href: "/multicurrency-account" },
      { label: "3ribe card", href: "/card" },
      { label: "Country coverage", href: "/coverage" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Customer stories", href: "/stories" },
      { label: "Press", href: "/press" },
      { label: "Careers", href: "/careers", badge: "We're hiring" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "/faq" },
      { label: "Help centre", href: "/help" },
      { label: "Developers", href: "/developers" },
      { label: "Terms and privacy", href: "/terms" },
    ],
  },
];

const socialLinks = [
  { label: "Facebook", href: "https://facebook.com" },
  { label: "X", href: "https://x.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "YouTube", href: "https://youtube.com" },
];

export default function Footer() {
  return (
    <footer className="bg-[#f4f3f7]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2 md:col-span-1">
            <Logo />
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold text-[#190a33]">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="flex items-center gap-2 text-sm text-[#190a33]/60 transition-colors hover:text-[#190a33]"
                    >
                      {link.label}
                      {link.badge && (
                        <span className="rounded-full bg-[#ec4ea0]/15 px-2 py-0.5 text-[10px] font-semibold text-[#ec4ea0]">
                          {link.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-semibold text-[#190a33]">
              Download app
            </h3>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href="#"
                className="flex items-center gap-2 rounded-xl bg-[#190a33] px-3 py-2 text-white"
              >
                <span className="text-xs leading-tight">
                  Download on the
                  <br />
                  <span className="text-sm font-semibold">App Store</span>
                </span>
              </a>
              <a
                href="#"
                className="flex items-center gap-2 rounded-xl bg-[#190a33] px-3 py-2 text-white"
              >
                <span className="text-xs leading-tight">
                  GET IT ON
                  <br />
                  <span className="text-sm font-semibold">Google Play</span>
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#190a33]/10 pt-8 sm:flex-row">
          <p className="text-sm text-[#190a33]/60">
            Copyright &copy; 3ribe {new Date().getFullYear()}.
          </p>

          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#190a33]/15 text-[#190a33]/60 transition-colors hover:bg-[#190a33]/5 hover:text-[#190a33]"
              >
                <span className="text-xs font-semibold">{social.label[0]}</span>
              </a>
            ))}
          </div>

          <button
            type="button"
            className="flex items-center gap-1.5 rounded-full border border-[#190a33]/15 px-3 py-1.5 text-sm font-medium text-[#190a33]/70 hover:text-[#190a33]"
          >
            English
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
              <path
                d="m5 7.5 5 5 5-5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
