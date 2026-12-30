import type { Metadata } from "next";
import Link from "next/link";
import DocumentList from "../components/DocumentList";
import LoadError from "../components/LoadError";
import PageHeader from "../components/PageHeader";
import { pageBody } from "../components/styles";
import { getDocuments } from "@/lib/documents";

export const metadata: Metadata = {
  title: "Neighborhood maps",
  description:
    "Maps of Spring Lake Farm's lake, dry pond and common areas, plus common area surveys.",
};

export const revalidate = 300;

export default async function NeighborhoodMapsPage() {
  const { documents, error } = await getDocuments(["map"]);

  return (
    <main id="main">
      <PageHeader
        eyebrow="Resident resources"
        title="Neighborhood maps"
        intro="The lake, the dry pond and the HOA's common areas."
      />
      <div className={pageBody}>
        <div className="max-w-180">
          {error ? (
            <LoadError what="Maps" />
          ) : documents.length === 0 ? (
            <p>
              Maps are being added. In the meantime,{" "}
              <Link href="/contact">contact the board</Link> for a copy.
            </p>
          ) : (
            <DocumentList
              id="maps"
              heading="Maps and surveys"
              documents={documents}
            />
          )}
        </div>
      </div>
    </main>
  );
}
