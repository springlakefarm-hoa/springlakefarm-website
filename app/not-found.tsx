import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "./components/PageHeader";
import { pageBody } from "./components/styles";

export const metadata: Metadata = {
  title: "Page not found",
};

const suggestions = [
  { href: "/", label: "Home page" },
  { href: "/resources", label: "Resident resources" },
  { href: "/documents", label: "Documents & forms" },
  { href: "/assessments", label: "Pay your assessment" },
  { href: "/contact", label: "Contact the board" },
];

export default function NotFound() {
  return (
    <main id="main">
      <PageHeader
        eyebrow="Page not found"
        title="We couldn't find that page"
        intro="It may have moved when the HOA website was redesigned, or the address may be mistyped."
      />

      <div className={pageBody}>
        <div className="max-w-180">
          <h2>Try one of these instead</h2>
          <ul className="m-0 list-none border-t border-line p-0">
            {suggestions.map(({ href, label }) => (
              <li key={href} className="border-b border-line">
                <Link
                  href={href}
                  className="block py-3.5 text-[18px] font-semibold no-underline hover:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-8">
            Still can&apos;t find what you need? Email{" "}
            <a href="mailto:board@springlakefarm.org">
              board@springlakefarm.org
            </a>{" "}
            and we&apos;ll point you in the right direction.
          </p>
        </div>
      </div>
    </main>
  );
}
