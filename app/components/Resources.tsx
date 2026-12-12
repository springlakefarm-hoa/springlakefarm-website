import Link from "next/link";

const resources = [
  { href: "/documents", label: "Documents & forms" },
  { href: "/faq", label: "Frequently asked questions" },
  { href: "/forms/pavilion", label: "Pavilion reservation" },
  { href: "/about", label: "Meet the HOA board" },
];

export default function Resources() {
  return (
    <aside aria-labelledby="fingertips-heading">
      <div className="rounded-sm bg-[#f0f5f3] px-7.5 py-6.5">
        <h2 id="fingertips-heading" className="text-[25px]">
          At your fingertips
        </h2>
        <ul className="m-0 list-none p-0">
          {resources.map(({ href, label }) => (
            <li key={label} className="border-b border-[#cbdad2] last:border-0">
              <Link
                className="block py-3 no-underline hover:underline"
                href={href}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          className="mt-3 inline-block text-[14px] font-[650]"
          href="/resources"
        >
          All resident resources
        </Link>
      </div>
      <div className="mt-6.25 text-[14px]">
        <h3>Your neighbors. Your board.</h3>
        <p className="my-1.5 text-muted">
          Have a question or want to get involved?
        </p>
        <a href="mailto:board@springlakefarm.org">board@springlakefarm.org</a>
      </div>
    </aside>
  );
}
