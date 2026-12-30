import type { Metadata } from "next";
import PageHeader from "../components/PageHeader";
import { pageBody } from "../components/styles";

export const metadata: Metadata = {
  title: "Local resources",
  description:
    "Stafford County services, utilities, schools, library, recreation and Virginia HOA law.",
};

const groups = [
  {
    heading: "County and safety",
    links: [
      {
        label: "Stafford County government",
        href: "https://staffordcountyva.gov/",
      },
      {
        label: "Stafford County Sheriff's Office",
        href: "https://www.staffordsheriff.com/",
      },
      {
        label: "Stafford County Parks and Recreation",
        href: "https://www.staffordparks.com/",
      },
      {
        label: "Regional Landfill and Recycling (R-Board)",
        href: "https://www.r-board.org/",
      },
      {
        label: "Marine Corps Base Quantico",
        href: "https://www.quantico.marines.mil/",
      },
    ],
  },
  {
    heading: "Utilities",
    links: [
      { label: "Dominion Energy", href: "https://www.dominionenergy.com/" },
      { label: "Verizon", href: "https://www.verizon.com/" },
      { label: "Xfinity (Comcast)", href: "https://www.xfinity.com/" },
    ],
  },
  {
    heading: "Schools and library",
    links: [
      {
        label: "Stafford County Public Schools",
        href: "https://www.staffordschools.net/",
      },
      {
        label: "Central Rappahannock Regional Library",
        href: "https://www.librarypoint.org/",
      },
    ],
  },
  {
    heading: "Recreation and news",
    links: [
      {
        label: "Stafford Soccer (Stafford Area Soccer Association)",
        href: "https://www.staffordsoccer.com/",
      },
      { label: "The Free Lance-Star", href: "https://fredericksburg.com/" },
      { label: "Washington Nationals", href: "https://www.mlb.com/nationals" },
      { label: "Washington Commanders", href: "https://www.commanders.com/" },
      { label: "D.C. United", href: "https://www.dcunited.com/" },
    ],
  },
  {
    heading: "HOA law",
    links: [
      {
        label: "Virginia Property Owners' Association Act",
        href: "https://law.lis.virginia.gov/vacodefull/title55.1/chapter18/",
      },
    ],
  },
];

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function LocalResourcesPage() {
  return (
    <main id="main">
      <PageHeader
        eyebrow="Resident resources"
        title="Local resources"
        intro="County services, utilities, schools and more for Spring Lake Farm residents."
      />

      <div
        className={`${pageBody} grid grid-cols-2 gap-x-18 gap-y-11.5 mobile:grid-cols-1 mobile:gap-y-8.5`}
      >
        {groups.map(({ heading, links }) => (
          <section key={heading} aria-labelledby={slug(heading)}>
            <h2 id={slug(heading)} className="mb-3">
              {heading}
            </h2>
            <ul className="m-0 list-none border-t border-line p-0">
              {links.map(({ label, href }) => (
                <li key={href} className="border-b border-line">
                  <a
                    href={href}
                    target="_blank"
                    className="block py-3 font-semibold no-underline hover:underline"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
