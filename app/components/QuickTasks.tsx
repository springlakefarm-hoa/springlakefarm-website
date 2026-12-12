import Link from "next/link";

const tasks = [
  {
    href: "/assessments",
    number: "01 / ASSESSMENTS",
    title: "Pay your assessment",
    text: "Dues, due dates and how to pay online.",
  },
  {
    href: "/documents",
    number: "02 / DOCUMENTS",
    title: "Get a form",
    text: "Covenants, requests, and reservations.",
  },
  {
    href: "/architectural-control-committee",
    number: "03 / HOME PROJECTS",
    title: "Plan an exterior change",
    text: "What needs approval and how to apply.",
  },
  {
    href: "/contact",
    number: "04 / GET IN TOUCH",
    title: "Contact the board",
    text: "Questions, help, and volunteering.",
  },
];

export default function QuickTasks() {
  return (
    <section
      aria-label="Common resident tasks"
      className="grid grid-cols-4 gap-6.25 border-b border-line py-7.5 mobile:grid-cols-2 mobile:gap-x-4.5 print:grid-cols-4!"
    >
      {tasks.map(({ href, number, title, text }) => (
        <Link
          key={number}
          href={href}
          className="border-r border-line pr-4.5 no-underline last:border-0 hover:underline mobile:nth-2:border-0"
        >
          <span className="text-[12px] tracking-[2px] text-green">
            {number}
          </span>
          <strong className="my-1.75 block text-[18px] mobile:text-[16px]">
            {title}
          </strong>
          <span className="block text-[14px] text-muted">{text}</span>
        </Link>
      ))}
    </section>
  );
}
