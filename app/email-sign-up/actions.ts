"use server";

import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase-admin";
import type { FieldErrors } from "../components/FormFields";

export type SignupResult =
  | { ok: true }
  | { ok: false; errors: FieldErrors; message?: string };

const schema = z.object({
  email: z
    .email("Enter an email address like name@example.com.")
    .trim()
    .toLowerCase()
    .max(200),
  name: z.string().trim().max(120).optional(),
  property_address: z.string().trim().max(200).optional(),
});

export async function subscribe(formData: FormData): Promise<SignupResult> {
  if (formData.get("website")) return { ok: true }; // spam bot

  const input = Object.fromEntries(
    [...formData.entries()].filter(
      ([, v]) => typeof v === "string" && v.trim() !== "",
    ),
  );

  const parsed = schema.safeParse(input);
  if (!parsed.success) {
    const errors: FieldErrors = {};
    for (const issue of parsed.error.issues) {
      errors[String(issue.path[0])] ??= issue.message;
    }
    return { ok: false, errors };
  }

  // Signing up again with the same email just re-subscribes it, and never
  // reveals whether that address was already on the list.
  const { error } = await supabaseAdmin.from("email_subscribers").upsert(
    {
      email: parsed.data.email,
      name: parsed.data.name ?? null,
      property_address: parsed.data.property_address ?? null,
      unsubscribed_at: null,
    },
    { onConflict: "email" },
  );

  if (error) {
    console.error("Email signup failed", error);
    return {
      ok: false,
      errors: {},
      message:
        "Something went wrong signing you up. Please try again in a few minutes.",
    };
  }

  return { ok: true };
}
