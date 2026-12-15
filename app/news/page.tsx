import type { Metadata } from "next";
import Link from "next/link";
import DocumentList from "../components/DocumentList";
import LoadError from "../components/LoadError";
import PageHeader from "../components/PageHeader";
import { getDocuments } from "@/lib/documents";
import {
  panelHeading,
  primaryButton,
  withSidePanel,
} from "../components/styles";

export const metadata: Metadata = {
  title: "HOA news",
  description:
    "Spring Lake Farm HOA newsletters, annual meeting minutes and letters from the board.",
};

export const revalidate = 300;

const sections = [
  { category: "newsletter", heading: "Newsletters" },
  { category: "minutes", heading: "Meeting minutes" },
  { category: "letter", heading: "Letters from the board" },
];

export default async function NewsPage() {
  const { documents, error } = await getDocuments(
    sections.map((s) => s.category),
  );

  return (
    <main id="main">
      <PageHeader
        eyebrow="From the HOA"
        title="HOA news"
        intro="Newsletters, annual meeting minutes and letters from the board, newest first."
      />

      <div className={withSidePanel}>
        <div>
          {error ? (
            <LoadError what="News" />
          ) : (
            sections.map(({ category, heading }) => (
              <DocumentList
                key={category}
                id={category}
                heading={heading}
                documents={documents.filter((d) => d.category === category)}
              />
            ))
          )}
        </div>

        <aside aria-labelledby="news-email-heading">
          <div className="rounded-sm bg-mist p-6">
            <h2 id="news-email-heading" className={panelHeading}>
              Get news by email
            </h2>
            <p>
              Meeting notices, reminders and the newsletter, sent to your inbox.
            </p>
            <Link href="/email-sign-up" className={primaryButton}>
              Sign up for email
            </Link>
          </div>
          <p className="mt-6 text-[14px]">
            Looking for the covenants or by-laws? They&apos;re in{" "}
            <Link href="/documents">Documents &amp; forms</Link>.
          </p>
        </aside>
      </div>
    </main>
  );
}
