const tasks = [
  {
    href: "https://webvault.bbt.com/as/paymentservices/start.aspx",
    external: true,
    number: "01 / ASSESSMENTS",
    title: "Find payment information",
    text: "Visit the current site's Payments link.",
  },
  {
    href: "https://www.springlakefarm.org/documents",
    number: "02 / DOCUMENTS",
    title: "Get a form",
    text: "Covenants, requests, and reservations.",
  },
  {
    href: "https://www.springlakefarm.org/architectural-control-committee",
    number: "03 / HOME PROJECTS",
    title: "Plan an exterior change",
    text: "Find architectural review guidance.",
  },
  {
    href: "mailto:board@springlakefarm.org",
    number: "04 / GET IN TOUCH",
    title: "Contact the board",
    text: "Questions, help, and volunteering.",
  },
];

export default function QuickTasks() {
  return (
    <section
      aria-label="Common resident tasks"
      className="grid grid-cols-4 gap-[25px] border-b border-line py-[30px] mobile:grid-cols-2 mobile:gap-x-[18px] print:grid-cols-4!"
    >
      {tasks.map(({ href, external, number, title, text }) => (
        <a
          key={number}
          href={href}
          {...(external && { target: "_blank", rel: "noopener" })}
          className="border-r border-line pr-[18px] no-underline last:border-0 hover:underline mobile:nth-2:border-0"
        >
          <span className="text-[12px] tracking-[2px] text-green">{number}</span>
          <strong className="my-[7px] block text-[18px] mobile:text-[16px]">
            {title}
          </strong>
          <span className="block text-[14px] text-muted">{text}</span>
        </a>
      ))}
    </section>
  );
}
