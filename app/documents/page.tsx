import type { Metadata } from "next";
import DocumentList from "../components/DocumentList";
import LoadError from "../components/LoadError";
import PageHeader from "../components/PageHeader";
import { getDocuments } from "@/lib/documents";

export const metadata: Metadata = {
  title: "Documents and forms",
  description:
    "Spring Lake Farm HOA governing documents, resident forms and common area surveys.",
};

// Documents change rarely; refresh the page at most every 5 minutes.
export const revalidate = 300;

const sections = [
  {
    category: "governing",
    heading: "Governing documents",
    intro: "The rules every Spring Lake Farm home is subject to.",
  },
  {
    category: "form",
    heading: "Forms",
    intro:
      "Download, fill out, and email completed forms to board@springlakefarm.org.",
  },
  {
    category: "map",
    heading: "Common area surveys",
    intro: "Surveys of the HOA's common areas from 2016.",
  },
];

export default async function DocumentsPage() {
  const { documents, error } = await getDocuments(
    sections.map((s) => s.category),
  );

  return (
    <main id="main">
      <PageHeader
        eyebrow="Resident resources"
        title="Documents and forms"
        intro="Governing documents, resident forms and surveys of the common areas."
      />

      <div className="mx-auto max-w-290 px-8 py-11.5 mobile:px-5.5 mobile:py-8.5">
        {error ? (
          <LoadError what="Documents" />
        ) : (
          sections.map(({ category, heading, intro }) => (
            <DocumentList
              key={category}
              id={category}
              heading={heading}
              intro={intro}
              documents={documents.filter((d) => d.category === category)}
            />
          ))
        )}
      </div>
    </main>
  );
}
