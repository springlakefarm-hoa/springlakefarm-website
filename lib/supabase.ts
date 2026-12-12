import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!url || !publishableKey) {
  throw new Error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
  );
}

/**
 * Read-only client for public pages. It uses the publishable key, so row level
 * security decides what it can see: published documents and nothing else.
 */
export const supabase = createClient(url, publishableKey, {
  auth: { persistSession: false },
});

/** Public download address for a file in the "documents" bucket. */
export function documentUrl(filePath: string) {
  return supabase.storage.from("documents").getPublicUrl(filePath).data
    .publicUrl;
}
