import { supabase } from "./supabase";

export type DocumentRow = {
  id: string;
  title: string;
  description: string | null;
  category: string;
  file_path: string;
  file_type: string;
  file_size_bytes: number | null;
};

/** Published documents in the given categories, in the board's chosen order. */
export async function getDocuments(categories: string[]) {
  const { data, error } = await supabase
    .from("documents")
    .select(
      "id, title, description, category, file_path, file_type, file_size_bytes",
    )
    .in("category", categories)
    .order("sort_order");

  return { documents: (data ?? []) as DocumentRow[], error };
}
