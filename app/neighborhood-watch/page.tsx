import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../components/PageHeader";
import Prose from "../components/Prose";
import {
  panelHeading,
  primaryButton,
  sideHeading,
  withSidePanel,
} from "../components/styles";

export const metadata: Metadata = {
  title: "Neighborhood Watch",
  description:
    "Help keep Spring Lake Farm safe: who to call, how to report concerns, and National Night Out.",
};

export default function NeighborhoodWatchPage() {
  return (
    <main id="main">
      <PageHeader
        eyebrow="Resident resources"
        title="Neighborhood Watch"
        intro="Neighbors looking out for neighbors. Here's who to call and how you can help."
      />

      <div className={withSidePanel}>
        <Prose>
          <h2>Who to call</h2>
          <ul>
            <li>
              <strong>Emergency, or a crime in progress:</strong> call{" "}
              <a href="tel:911">911</a>.
            </li>
            <li>
              <strong>
                Suspicious activity, unlicensed vehicles or anything that
                isn&apos;t an emergency:
              </strong>{" "}
              call the Stafford County Sheriff&apos;s non-emergency line at{" "}
              <a href="tel:+15406584400">(540) 658-4400</a>.
            </li>
            <li>
              <strong>Something the HOA should know about,</strong> like damage
              to a common area: <Link href="/contact">contact the board</Link>.
            </li>
          </ul>

          <h2>Slow down</h2>
          <p>
            The speed limit throughout Spring Lake Farm is{" "}
            <strong>25 MPH</strong>. Children, walkers and pets use our streets
            every day.
          </p>

          <h2>National Night Out</h2>
          <p>
            Each August, neighborhoods across the country join local law
            enforcement for National Night Out, an evening to meet your
            neighbors, get to know local officers, and build a safer community.
            It&apos;s organized nationally by the{" "}
            <a href="https://natw.org/">National Association of Town Watch</a>.
          </p>
          <p>
            Watch the <Link href="/news">HOA news</Link> page and your email for
            Spring Lake Farm&apos;s plans each year.
          </p>
        </Prose>

        <aside
          aria-label="Volunteering and reporting"
          className="flex flex-col gap-6"
        >
          <section
            aria-labelledby="urgent-heading"
            className="rounded-sm border-2 border-error p-6"
          >
            <h2 id="urgent-heading" className={panelHeading}>
              In an emergency
            </h2>
            <p className="mb-0">
              Call <a href="tel:911">911</a>. The HOA board can&apos;t respond
              to emergencies.
            </p>
          </section>

          <section
            aria-labelledby="volunteer-heading"
            className="rounded-sm bg-tint p-6"
          >
            <h2 id="volunteer-heading" className={panelHeading}>
              Volunteer
            </h2>
            <p>
              Help organize Neighborhood Watch or National Night Out. The board
              welcomes volunteers.
            </p>
            <Link href="/contact" className={primaryButton}>
              Contact the board
            </Link>
          </section>

          <section aria-labelledby="sheriff-heading" className="text-[14px]">
            <h2 id="sheriff-heading" className={sideHeading}>
              Stafford County Sheriff&apos;s Office
            </h2>
            <p className="mb-0">
              <a href="https://www.staffordsheriff.com/" target="_blank">
                staffordsheriff.com
              </a>
            </p>
          </section>
        </aside>
      </div>
    </main>
  );
}
