import type { Metadata } from "next";
import PageHeader from "../components/PageHeader";
import { documentUrl, supabase } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Documents and forms",
  description:
    "Spring Lake Farm HOA governing documents, resident forms and common area surveys.",
};

// Documents change rarely; refresh the page at most every 5 minutes.
export const revalidate = 300;

type DocumentRow = {
  id: string;
  title: string;
  description: string | null;
  category: string;
  file_path: string;
  file_type: string;
  file_size_bytes: number | null;
};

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
  const { data, error } = await supabase
    .from("documents")
    .select(
      "id, title, description, category, file_path, file_type, file_size_bytes",
    )
    .in(
      "category",
      sections.map((s) => s.category),
    )
    .order("sort_order");

  const documents = (data ?? []) as DocumentRow[];

  return (
    <>
      <PageHeader
        eyebrow="Resident resources"
        title="Documents and forms"
        intro="Governing documents, resident forms and surveys of the common areas."
      />

      <main
        id="main"
        className="mx-auto max-w-290 px-8 py-11.5 mobile:px-5.5 mobile:py-8.5"
      >
        {error ? (
          <p role="alert" className="rounded-sm bg-[#f0f5f3] p-6">
            Documents couldn&apos;t be loaded right now. Please try again in a
            few minutes or email{" "}
            <a href="mailto:board@springlakefarm.org">
              board@springlakefarm.org
            </a>{" "}
            for a copy.
          </p>
        ) : (
          sections.map(({ category, heading, intro }) => {
            const items = documents.filter((d) => d.category === category);
            if (items.length === 0) return null;

            return (
              <section
                key={category}
                aria-labelledby={`${category}-heading`}
                className="mb-11.5 last:mb-0"
              >
                <h2 id={`${category}-heading`} className="mb-2">
                  {heading}
                </h2>
                <p className="text-muted">{intro}</p>

                <ul className="m-0 list-none border-t border-line p-0">
                  {items.map((doc) => (
                    <li
                      key={doc.id}
                      className="flex items-start justify-between gap-6 border-b border-line py-4 mobile:flex-col mobile:gap-2"
                    >
                      <div>
                        <strong className="block text-[18px]">
                          {doc.title}
                        </strong>
                        {doc.description && (
                          <span className="block text-[14px] text-muted">
                            {doc.description}
                          </span>
                        )}
                      </div>

                      <a
                        href={documentUrl(doc.file_path)}
                        className="shrink-0 rounded-sm border border-line px-4 py-2 text-[14px] font-semibold no-underline hover:bg-[#f0f5f3] hover:underline"
                      >
                        Download <span>{doc.title}, </span>
                        <span>
                          ({fileLabel(doc.file_type, doc.file_size_bytes)})
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })
        )}
      </main>
    </>
  );
}

/** "PDF, 1.2 MB" or "Word, 48 KB", so residents know what they're opening. */
function fileLabel(type: string, bytes: number | null) {
  const kind = type === "docx" ? "Word" : type.toUpperCase();
  if (!bytes) return kind;
  const size =
    bytes >= 1_000_000
      ? `${(bytes / 1_000_000).toFixed(1)} MB`
      : `${Math.max(1, Math.round(bytes / 1000))} KB`;
  return `${kind}, ${size}`;
}
