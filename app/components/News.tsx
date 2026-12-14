import Link from "next/link";
import { fileLabel } from "@/lib/format";
import { documentUrl, supabase } from "@/lib/supabase";

const KIND: Record<string, string> = {
  newsletter: "Newsletter",
  minutes: "Meeting minutes",
  letter: "Letter from the board",
};

type NewsRow = {
  id: string;
  title: string;
  description: string | null;
  category: string;
  file_path: string;
  file_type: string;
  file_size_bytes: number | null;
};

/** The three newest dated items, each linking straight to its file. */
export default async function News() {
  const { data, error } = await supabase
    .from("documents")
    .select(
      "id, title, description, category, file_path, file_type, file_size_bytes",
    )
    .in("category", Object.keys(KIND))
    .order("sort_order")
    .limit(3);

  const items = (data ?? []) as NewsRow[];

  return (
    <section aria-labelledby="news-heading">
      <h2 id="news-heading">From the HOA</h2>

      {error || items.length === 0 ? (
        <p className="border-t border-line py-4.5 text-[14px] text-muted">
          News couldn&apos;t be loaded right now. Please check back soon.
        </p>
      ) : (
        items.map((item) => (
          <article key={item.id} className="border-t border-line py-4.5">
            <div className="text-[12px] tracking-[1px] text-green uppercase">
              {KIND[item.category]}
            </div>
            <h3>
              <a href={documentUrl(item.file_path)}>{item.title}</a>
            </h3>
            <p className="mb-0 text-[14px] text-muted">
              {item.description && <>{item.description} </>}(
              {fileLabel(item.file_type, item.file_size_bytes)})
            </p>
          </article>
        ))
      )}

      <Link className="mt-2 inline-block text-[14px] font-[650]" href="/news">
        All news and meeting records
      </Link>
    </section>
  );
}
