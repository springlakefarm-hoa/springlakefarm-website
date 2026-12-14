import { fileLabel } from "@/lib/format";
import { documentUrl } from "@/lib/supabase";
import type { DocumentRow } from "@/lib/documents";

export default function DocumentList({
  id,
  heading,
  intro,
  documents,
}: {
  id: string;
  heading: string;
  intro?: string;
  documents: DocumentRow[];
}) {
  if (documents.length === 0) return null;
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="mb-11.5 scroll-mt-6 last:mb-0"
    >
      <h2 id={`${id}-heading`} className="mb-2">
        {heading}
      </h2>
      {intro && <p className="text-muted">{intro}</p>}

      <ul className="m-0 list-none border-t border-line p-0">
        {documents.map((doc) => (
          <li
            key={doc.id}
            className="flex items-start justify-between gap-6 border-b border-line py-4 mobile:flex-col mobile:gap-2"
          >
            <div>
              <strong className="block text-[18px]">{doc.title}</strong>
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
              Download <span className="sr-only">{doc.title}, </span>
              <span className="font-normal text-muted">
                ({fileLabel(doc.file_type, doc.file_size_bytes)})
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
