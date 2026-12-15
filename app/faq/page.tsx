import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../components/PageHeader";
import Prose from "../components/Prose";
import { pageBody } from "../components/styles";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description:
    "Answers to common Spring Lake Farm HOA questions: approvals, fences, lampposts, trash cans, assessments and more.",
};

const faqs: { q: string; a: React.ReactNode }[] = [
  {
    q: "What changes need ACC approval?",
    a: (
      <>
        Any change to the outside of your home or lot: buildings, garages,
        fences, decks, porches, awnings, and any change to exterior colors or
        design. See{" "}
        <Link href="/architectural-control-committee">
          Architectural review
        </Link>{" "}
        for the full list.
      </>
    ),
  },
  {
    q: "How do I get approval?",
    a: (
      <>
        Submit an Exterior Modification Request at least 30 days before your
        project starts. Changes should generally match your home now or what
        already exists elsewhere in the neighborhood.{" "}
        <Link href="/architectural-control-committee">How to apply</Link>.
      </>
    ),
  },
  {
    q: "What's the orange tag on my door?",
    a: "It means something on your property doesn't meet the covenants. If it's still there a week later, the board will send a letter before any fines begin, and will work with you to fix it.",
  },
  {
    q: "Do I have to keep my lamppost lit?",
    a: "Yes. Every home has a lamppost on a dusk-to-dawn switch. Keep it working and lit at night for everyone's safety. Changing the lamppost itself needs ACC approval.",
  },
  {
    q: "Can I keep my trash can in front of the garage?",
    a: "No. Trash cans must be stored out of sight, or screened at the side of your home by plants or another covering.",
  },
  {
    q: "Can I change my front door color?",
    a: "Yes, with ACC approval and within the neighborhood's color guidelines.",
  },
  {
    q: "Can I put up a chain-link fence?",
    a: "No. Fences must be wood, brick or approved composite (faux wood), in natural, stained, wood-tone or white painted wood, or red brick, and no higher than about 6 feet. Fences need ACC approval.",
  },
  {
    q: "When is my assessment due?",
    a: (
      <>
        The assessment year runs July 1 to June 30. The $220 payment is due July
        31, with a 10% late fee after that.{" "}
        <Link href="/assessments">How to pay</Link>.
      </>
    ),
  },
  {
    q: "What do my dues pay for?",
    a: "Common-area electricity, insurance and grounds maintenance, the newsletter, postage, social events, and improvements such as lake access, the playground and the gazebo.",
  },
  {
    q: "How do I get HOA emails?",
    a: (
      <>
        <Link href="/email-sign-up">Sign up for email updates</Link> for news,
        meeting notices and reminders.
      </>
    ),
  },
  {
    q: "How can I get involved?",
    a: (
      <>
        The board and committees are all volunteers, and help with social events
        is always welcome.{" "}
        <a href="mailto:board@springlakefarm.org">Email the board</a>.
      </>
    ),
  },
];

export default function FaqPage() {
  return (
    <main id="main">
      <PageHeader
        eyebrow="Resident resources"
        title="Frequently asked questions"
        intro="Quick answers to the questions residents ask most."
      />

      <div className={pageBody}>
        <Prose>
          {/* Answers slide open where the browser supports animating ::details-content; elsewhere they open instantly. */}
          <div className="border-t border-line">
            {faqs.map(({ q, a }) => (
              <details
                key={q}
                className="group border-b border-line [interpolate-size:allow-keywords] details-content:h-0 details-content:overflow-hidden open:details-content:h-auto motion-safe:details-content:transition-[height,content-visibility] motion-safe:details-content:duration-300 motion-safe:details-content:[transition-behavior:allow-discrete]"
              >
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[18px] font-semibold after:text-[24px] after:leading-none after:font-normal after:text-green after:content-['+'] group-open:after:content-['−'] [&::-webkit-details-marker]:hidden">
                  {q}
                </summary>
                <p className="pb-4 text-muted">{a}</p>
              </details>
            ))}
          </div>
          <p className="mt-8">
            Didn&apos;t find your answer?{" "}
            <Link href="/contact">Contact the board</Link>.
          </p>
        </Prose>
      </div>
    </main>
  );
}
