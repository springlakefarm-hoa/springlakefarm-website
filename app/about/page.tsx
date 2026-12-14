import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../components/PageHeader";

export const metadata: Metadata = {
  title: "Our board",
  description:
    "Meet the Spring Lake Farm HOA Board of Directors and committees, and find out how to get involved.",
};

/**
 * From the old site; the board confirms names and roles before launch.
 * (Later these move into the admin section so the board can update them.)
 */
const officers = [
  { name: "John Lohmeyer", role: "President" },
  { name: "Nicole Rhodes", role: "Vice President" },
  { name: "Kavin Reid", role: "Treasurer" },
  { name: "Dave Neesen", role: "Secretary" },
  { name: "Mike Rhodes", role: "Architectural Control Committee" },
  { name: "Eric Halpin", role: "Member" },
];

const committees = [
  { name: "Architectural review", members: "Mike Rhodes" },
  { name: "Welcoming", members: "Darcey Neeson" },
  { name: "Building and grounds", members: "All board members" },
  { name: "Website", members: "TBD" },
];

export default function BoardPage() {
  return (
    <main id="main">
      <PageHeader
        eyebrow="Our board"
        title="Your neighbors. Your board."
        intro="Spring Lake Farm is run by volunteers who live here too. Officers are elected at each Annual Meeting for a one-year term."
      />

      <div className="mx-auto grid max-w-290 grid-cols-[1.5fr_1fr] gap-18 px-8 py-11.5 mobile:grid-cols-1 mobile:gap-8 mobile:px-5.5 mobile:py-8.5">
        <div>
          <section aria-labelledby="officers-heading" className="mb-11.5">
            <h2 id="officers-heading">Board of Directors</h2>
            <ul className="m-0 grid list-none grid-cols-2 gap-x-8 border-t border-line p-0 mobile:grid-cols-1">
              {officers.map(({ name, role }) => (
                <li key={name} className="border-b border-line py-4">
                  <strong className="block text-[18px]">{name}</strong>
                  <span className="text-[14px] text-muted">{role}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="committees-heading">
            <h2 id="committees-heading">Committees</h2>
            <dl className="m-0 border-t border-line">
              {committees.map(({ name, members }) => (
                <div
                  key={name}
                  className="grid grid-cols-[220px_1fr] border-b border-line py-3 mobile:grid-cols-1"
                >
                  <dt className="font-semibold">{name}</dt>
                  <dd className="m-0 text-muted">{members}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <aside
          aria-label="Contacting and joining the board"
          className="flex flex-col gap-6"
        >
          <section
            aria-labelledby="involved-heading"
            className="rounded-sm bg-[#f0f5f3] p-6"
          >
            <h2
              id="involved-heading"
              className="mb-2 font-sans text-[20px] font-semibold"
            >
              Get involved
            </h2>
            <p>
              The board is always looking for neighbors to help, on the board, a
              committee, or with social events.
            </p>
            <a
              href="mailto:board@springlakefarm.org"
              className="inline-block rounded-sm bg-green px-5 py-2.75 text-[14px] font-semibold text-white no-underline hover:underline"
            >
              Email the board
            </a>
          </section>

          <section aria-labelledby="records-heading" className="text-[14px]">
            <h2
              id="records-heading"
              className="mb-2 font-sans text-[18px] font-semibold"
            >
              Meeting records
            </h2>
            <p className="mb-0">
              Annual meeting minutes and newsletters are in{" "}
              <Link href="/news">HOA news</Link>.
            </p>
          </section>

          <section aria-labelledby="mail-heading" className="text-[14px]">
            <h2
              id="mail-heading"
              className="mb-2 font-sans text-[18px] font-semibold"
            >
              Mailing address
            </h2>
            <address className="not-italic">
              Spring Lake Farm HOA
              <br />
              PO Box 368
              <br />
              Stafford, VA 22463
            </address>
          </section>
        </aside>
      </div>
    </main>
  );
}
