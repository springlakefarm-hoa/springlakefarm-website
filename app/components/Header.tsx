"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";

const links = [
  { href: "/resources", label: "Resident resources" },
  { href: "/documents", label: "Documents & forms" },
  { href: "/news", label: "HOA news" },
  { href: "/about", label: "Our board" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDetailsElement>(null);

  // A link counts as current on its own page and on pages beneath it.
  const isCurrent = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  // The layout stays mounted between pages, so close the phone menu after a tap.
  const closeMenu = () => menuRef.current?.removeAttribute("open");

  return (
    <header className="mx-auto max-w-290 px-8 mobile:px-5.5">
      <div className="flex flex-col items-center justify-between gap-5.5 pt-6 pb-0 mobile:gap-0 mobile:py-4.5 print:gap-5.5! print:pt-6! print:pb-0!">
        <Link
          href="/"
          aria-label="Spring Lake Farm Homeowners Association, home page"
          className="flex max-w-full shrink-0 flex-col items-center gap-1.5 text-center no-underline hover:underline"
        >
          {/* The words beside the logo already name the link, so the image itself is decorative. */}
          <Image
            className="block h-auto w-70 max-w-full mobile:w-60"
            src="/spring-lake-original-logo.png"
            alt=""
            width={682}
            height={176}
            priority
          />

          <span>
            <strong className="block font-serif text-[24px] leading-[normal] font-normal mobile:text-[23px]">
              Spring Lake Farm
            </strong>
            <small className="text-[11px] tracking-[2px] uppercase mobile:text-[10px]">
              Homeowners Association
            </small>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="flex w-full justify-center gap-3 border-t border-line py-2 text-[14px] font-semibold mobile:hidden print:flex!"
        >
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={isCurrent(href) ? "page" : undefined}
              className="rounded-sm px-5 py-2.5 no-underline hover:bg-[#f0f5f3] aria-[current=page]:bg-[#f0f5f3] aria-[current=page]:text-green"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>

      <details
        ref={menuRef}
        className="group mb-4 hidden mobile:block print:hidden!"
      >
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between rounded-sm bg-ink px-4 py-2.5 font-[650] text-white after:text-[24px] after:leading-none after:content-['+'] group-open:after:content-['−'] [&::-webkit-details-marker]:hidden">
          Menu <span className="sr-only">— site navigation</span>
        </summary>

        <nav
          aria-label="Mobile navigation"
          className="flex flex-col border-b border-line py-2 text-[14px] font-semibold"
        >
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={closeMenu}
              aria-current={isCurrent(href) ? "page" : undefined}
              className="block min-h-12 px-4 py-3 no-underline hover:bg-[#f0f5f3] hover:underline aria-[current=page]:text-green"
            >
              {label}
            </Link>
          ))}
        </nav>
      </details>
    </header>
  );
}
