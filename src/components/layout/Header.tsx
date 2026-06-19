"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "@/components/icons/Logo";
import { ChevronDownIcon } from "@/components/icons/Icons";

type NavItem = {
  label: string;
  href?: string;
  hasDropdown?: boolean;
};

const navItems: NavItem[] = [
  { label: "Products", hasDropdown: true },
  { label: "Pricing", href: "/pricing" },
  { label: "Company", hasDropdown: true },
  { label: "Resources", hasDropdown: true },
];

const mobileLinks = [
  { label: "Multicurrency account", href: "/multicurrency-account" },
  { label: "Contact us", href: "/contact" },
];

type HeaderProps = {
  dark?: boolean;
};

export default function Header({ dark }: HeaderProps) {
  const [open, setOpen] = useState(false);

  const textColor = dark ? "text-white/80" : "text-[#190a33]/70";
  const textHover = dark ? "hover:text-white" : "hover:text-[#190a33]";

  return (
    <header
      className={
        dark
          ? "relative z-50 bg-transparent"
          : "sticky top-0 z-50 border-b border-black/5 bg-white"
      }
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <div className="flex items-center gap-10">
          <Link href="/" aria-label="3ribe home">
            <Logo light={dark} />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) =>
              item.href ? (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`text-sm font-medium ${textColor} ${textHover} transition-colors`}
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  key={item.label}
                  type="button"
                  className={`flex items-center gap-1 text-sm font-medium ${textColor} ${textHover} transition-colors`}
                >
                  {item.label}
                  <ChevronDownIcon className="h-3.5 w-3.5" />
                </button>
              ),
            )}
          </nav>
        </div>

        <div className="hidden items-center gap-3 sm:flex">
          <Link
            href="/sign-in"
            className={
              dark
                ? "rounded-full border border-white/30 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                : "rounded-full border border-[#190a33]/15 px-5 py-2 text-sm font-semibold text-[#190a33] transition-colors hover:bg-[#190a33]/5"
            }
          >
            Log in
          </Link>
          <Link
            href="/sign-up"
            className="rounded-full bg-[#ec4ea0] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#d63d8d]"
          >
            Register
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          className={`flex h-10 w-10 items-center justify-center rounded-lg border lg:hidden ${
            dark ? "border-white/30 text-white" : "border-[#190a33]/15 text-[#190a33]"
          }`}
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
            <path
              d="M4 6h16M4 12h16M4 18h16"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {open && (
        <div
          className={`border-t px-5 py-4 lg:hidden ${
            dark ? "border-white/10" : "border-black/5"
          }`}
        >
          <nav className="flex flex-col gap-3">
            {[...navItems, ...mobileLinks].map((link) => (
              <Link
                key={link.label}
                href={link.href ?? "#"}
                className={`text-sm font-medium ${textColor} ${textHover}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2">
            <Link
              href="/sign-in"
              className={
                dark
                  ? "rounded-full border border-white/30 px-5 py-2.5 text-center text-sm font-semibold text-white"
                  : "rounded-full border border-[#190a33]/15 px-5 py-2.5 text-center text-sm font-semibold text-[#190a33]"
              }
            >
              Log in
            </Link>
            <Link
              href="/sign-up"
              className="rounded-full bg-[#ec4ea0] px-5 py-2.5 text-center text-sm font-semibold text-white"
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
