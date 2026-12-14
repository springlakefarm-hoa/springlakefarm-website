import Link from "next/link";

/**
 * The four things residents most often come to do, each with one short line.
 * None of them repeats the main menu.
 * Figures are from the old site; the board confirms them before launch.
 */
const tasks = [
  {
    href: "/assessments",
    number: "01 / ASSESSMENTS",
    title: "Pay your assessment",
    text: "$220 a year, due July 31.",
  },
  {
    href: "/architectural-control-committee",
    number: "02 / HOME PROJECTS",
    title: "Plan an exterior change",
    text: "Apply 30 days before work starts.",
  },
  {
    href: "/documents#form-heading",
    number: "03 / SELLING OR RENTING",
    title: "Selling or renting?",
    text: "Disclosure packet and lease forms.",
  },
  {
    href: "/forms/pavilion",
    number: "04 / LAKE PAVILION",
    title: "Reserve the pavilion",
    text: "Request a date for your event.",
  },
];

export default function QuickTasks() {
  return (
    <section
      aria-labelledby="tasks-heading"
      className="grid grid-cols-4 gap-6.25 border-b border-line py-7.5 mobile:grid-cols-1 mobile:gap-0 mobile:py-2 print:grid-cols-4!"
    >
      <h2 id="tasks-heading" className="sr-only">
        Common resident tasks
      </h2>

      {tasks.map(({ href, number, title, text }) => (
        // The whole card is clickable, but only the title names the link,
        // so screen readers hear "Pay your assessment", not the whole card.
        <article
          key={number}
          className="group relative border-r border-line pr-4.5 last-of-type:border-r-0 mobile:border-r-0 mobile:border-b mobile:py-4 mobile:pr-0 mobile:last-of-type:border-b-0"
        >
          <span
            aria-hidden="true"
            className="text-[12px] tracking-[2px] text-green"
          >
            {number}
          </span>
          <h3 className="my-1.75 text-[18px] mobile:text-[16px]">
            <Link
              href={href}
              className="font-semibold no-underline group-hover:underline after:absolute after:inset-0"
            >
              {title}
            </Link>
          </h3>
          <p className="m-0 text-[14px] text-muted">{text}</p>
        </article>
      ))}
    </section>
  );
}
