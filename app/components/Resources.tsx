const resources = [
  { href: "https://www.springlakefarm.org/documents", label: "Documents & forms" },
  { href: "https://www.springlakefarm.org/forms-and-docs", label: "Frequently asked questions" },
  { href: "https://www.springlakefarm.org/documents", label: "Pavilion reservation form" },
  { href: "https://www.springlakefarm.org/about", label: "Meet the HOA board" },
];

export default function Resources() {
  return (
    <aside id="resources">
      <div className="rounded-[4px] bg-[#f0f5f3] px-[30px] py-[26px]">
        <h2 className="text-[25px]">At your fingertips</h2>
        {resources.map(({ href, label }) => (
          <a
            key={label}
            className="block border-b border-[#cbdad2] py-3 no-underline last:border-0 hover:underline"
            href={href}
          >
            {label}
          </a>
        ))}
      </div>
      <div className="mt-[25px] text-[14px]">
        <h3>Your neighbors. Your board.</h3>
        <p className="my-[6px] text-muted">
          Have a question or want to get involved?
        </p>
        <a href="mailto:board@springlakefarm.org">board@springlakefarm.org</a>
      </div>
    </aside>
  );
}
