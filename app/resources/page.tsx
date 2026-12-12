import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../components/PageHeader";

export const metadata: Metadata = {
  title: "Resident resources",
  description:
    "Pay assessments, find documents and forms, request an exterior change, and learn about the Spring Lake Farm neighborhood.",
};

type Resource = { href: string; label: string; text: string };

const groups: { heading: string; items: Resource[] }[] = [
  {
    heading: "Everyday tasks",
    items: [
      {
        href: "/assessments",
        label: "Pay your assessment",
        text: "Annual dues, due dates, late fees and the online payment link.",
      },
      {
        href: "/documents",
        label: "Documents and forms",
        text: "Covenants, by-laws, and every resident form in one place.",
      },
      {
        href: "/architectural-control-committee",
        label: "Request an exterior change",
        text: "What needs approval and how to submit a modification request.",
      },
      {
        href: "/forms/pavilion",
        label: "Reserve the lake pavilion",
        text: "Check open dates and request a reservation.",
      },
      {
        href: "/faq",
        label: "Frequently asked questions",
        text: "Fences, lampposts, trash cans, dues and more.",
      },
    ],
  },
  {
    heading: "Around the neighborhood",
    items: [
      {
        href: "/neighborhood-maps",
        label: "Neighborhood maps",
        text: "The lake, the dry pond and the common areas.",
      },
      {
        href: "/neighborhood-watch",
        label: "Neighborhood Watch",
        text: "Volunteer, National Night Out and who to call.",
      },
      {
        href: "/local-businesses",
        label: "Local businesses",
        text: "Services offered by your neighbors.",
      },
      {
        href: "/local-resources",
        label: "Local resources",
        text: "County services, utilities, schools and recreation.",
      },
      {
        href: "/community",
        label: "About the community",
        text: "Where we are, how to get here and nearby schools.",
      },
    ],
  },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Resident resources"
        title="Everything you need, in one place"
        intro="Forms, payments, guidelines and neighborhood information for Spring Lake Farm residents."
      />

      <main
        id="main"
        className="mx-auto max-w-290 px-8 py-11.5 mobile:px-5.5 mobile:py-8.5"
      >
        {groups.map(({ heading, items }) => (
          <section
            key={heading}
            aria-labelledby={slug(heading)}
            className="mb-11.5 last:mb-0"
          >
            <h2 id={slug(heading)}>{heading}</h2>
            <ul className="grid list-none grid-cols-2 gap-x-12 p-0 mobile:grid-cols-1">
              {items.map(({ href, label, text }) => (
                <li key={href} className="border-b border-line">
                  <Link
                    href={href}
                    className="block py-4 no-underline hover:underline"
                  >
                    <strong className="block text-[18px]">{label}</strong>
                    <span className="block text-[14px] text-muted">{text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </>
  );
}

function slug(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
