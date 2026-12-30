import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../components/PageHeader";
import Prose from "../components/Prose";
import {
  panel,
  panelHeading,
  sideHeading,
  withSidePanel,
} from "../components/styles";

export const metadata: Metadata = {
  title: "About the community",
  description:
    "Spring Lake Farm is a neighborhood of single-family homes in northern Stafford County, Virginia. Location, directions and schools.",
};

const schools = [
  { level: "Elementary", name: "Garrisonville Elementary School" },
  { level: "Middle", name: "A.G. Wright Middle School" },
  { level: "High", name: "Mountain View High School" },
];

export default function CommunityPage() {
  return (
    <main id="main">
      <PageHeader
        eyebrow="Our neighborhood"
        title="About Spring Lake Farm"
        intro="A community of single-family homes in northern Stafford County. Close to everything, and a place to get away from it all."
      />

      <div className={withSidePanel}>
        <Prose>
          <h2>The neighborhood</h2>
          <p>
            Spring Lake Farm is in northern Stafford County, Virginia, about 38
            miles south of Washington, D.C. and 13 miles north of
            Fredericksburg. It&apos;s minutes from I-95 and the commuter lots,
            and the Quantico VRE station is nearby.
          </p>
          <p>
            Residents take pride in their homes and in keeping the neighborhood
            looking its best, with the lake and common areas shared by everyone.
          </p>

          <h2>Getting here</h2>
          <ol>
            <li>
              Take I-95 to exit 143B (Garrisonville Road, Route 610 West).
            </li>
            <li>Turn left onto Shelton Shop Road (Route 648).</li>
            <li>Turn right onto Spring Lake Drive.</li>
          </ol>

          <p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Spring+Lake+Drive+Stafford+VA+22556"
              target="_blank"
            >
              Open Spring Lake Drive in Google Maps
            </a>
          </p>

          <h2>Schools</h2>
          <p>Spring Lake Farm is served by Stafford County Public Schools:</p>
          <dl className="m-0 mb-5 border-t border-line">
            {schools.map(({ level, name }) => (
              <div
                key={level}
                className="grid grid-cols-[140px_1fr] border-b border-line py-3 mobile:grid-cols-1"
              >
                <dt className="font-semibold">{level}</dt>
                <dd className="m-0">{name}</dd>
              </div>
            ))}
          </dl>
          <p>
            School boundaries can change, so confirm with{" "}
            <a href="https://www.staffordschools.net/" target="_blank">
              Stafford County Public Schools
            </a>
            .
          </p>
        </Prose>

        <aside
          aria-label="Neighborhood details"
          className="flex flex-col gap-6"
        >
          <section aria-labelledby="new-heading" className={panel}>
            <h2 id="new-heading" className={panelHeading}>
              New to the neighborhood?
            </h2>
            <ul className="mb-0 pl-5 [&_li]:mb-1.5">
              <li>
                <Link href="/email-sign-up">Sign up for HOA email</Link>
              </li>
              <li>
                <Link href="/assessments">How assessments work</Link>
              </li>
              <li>
                <Link href="/faq">Common questions</Link>
              </li>
            </ul>
          </section>

          <section aria-labelledby="address-heading" className="text-[14px]">
            <h2 id="address-heading" className={sideHeading}>
              Address
            </h2>
            <address className="mb-0 not-italic">
              Spring Lake Drive, Stafford, VA 22556
              <br />
              Mail: PO Box 368, Stafford, VA 22463
            </address>
          </section>

          <section aria-labelledby="facebook-heading" className="text-[14px]">
            <h2 id="facebook-heading" className={sideHeading}>
              Community Facebook page
            </h2>
            <p className="mb-0">
              <a
                href="https://www.facebook.com/SpringLakeFarmHOA"
                target="_blank"
              >
                Spring Lake Farm HOA on Facebook
              </a>
            </p>
          </section>
        </aside>
      </div>
    </main>
  );
}
