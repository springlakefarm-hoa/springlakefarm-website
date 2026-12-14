import Link from "next/link";
import { documentUrl } from "@/lib/supabase";

/**
 * Answers residents look up most, right on the homepage.
 * Figures are from the old site; the board confirms them before launch.
 */
const facts = [
  {
    term: "Assessment",
    detail: "$220 a year, due July 31. 10% late fee after.",
  },
  {
    term: "Exterior changes",
    detail: "ACC approval before work starts, 30 days ahead.",
  },
  { term: "Trash cans", detail: "Kept out of sight except on collection day." },
  { term: "Lampposts", detail: "Lit from dusk to dawn." },
  {
    term: "Fences",
    detail: "Wood, brick or approved composite. No chain link.",
  },
  { term: "Parking", detail: "No boats or trailers in front of homes." },
  { term: "Speed limit", detail: "25 MPH throughout the neighborhood." },
];

export default function GoodToKnow() {
  return (
    <aside aria-label="Good to know and contacting the board">
      <section
        aria-labelledby="good-to-know-heading"
        className="rounded-sm bg-[#f0f5f3] px-7.5 py-6.5"
      >
        <h2 id="good-to-know-heading" className="text-[25px]">
          Good to know
        </h2>

        <dl className="m-0 text-[14px]">
          {facts.map(({ term, detail }) => (
            <div key={term} className="border-b border-[#cbdad2] py-2.5">
              <dt className="font-semibold">{term}</dt>
              <dd className="m-0 text-muted">{detail}</dd>
            </div>
          ))}
          <div className="py-2.5">
            <dt className="font-semibold">Sheriff, non-emergency</dt>
            <dd className="m-0">
              <a href="tel:+15406584400">(540) 658-4400</a>
            </dd>
          </div>
        </dl>

        <p className="mt-3 mb-0 text-[14px]">
          <Link className="font-[650]" href="/faq">
            More answers in the FAQ
          </Link>
          {" · "}
          <a
            className="font-[650]"
            href={documentUrl("governing/declaration-of-covenants-2021.pdf")}
          >
            Read the covenants
          </a>
        </p>
      </section>

      <section aria-labelledby="board-heading" className="mt-6.25 text-[14px]">
        <h2
          id="board-heading"
          className="mb-1.5 font-sans text-[18px] font-semibold"
        >
          Your neighbors. Your board.
        </h2>
        <p className="my-1.5 text-muted">
          Board members are volunteers who live here too. Have a question or
          want to help out?
        </p>
        <a href="mailto:board@springlakefarm.org">board@springlakefarm.org</a>
      </section>
    </aside>
  );
}
