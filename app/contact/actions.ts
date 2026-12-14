"use server";

import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase-admin";
import type { FieldErrors } from "../components/FormFields";
import { TOPICS } from "./topics";

export type ContactResult =
  | { ok: true }
  | { ok: false; errors: FieldErrors; message?: string };

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(120),
  email: z
    .email("Enter an email address like name@example.com.")
    .trim()
    .max(200),
  phone: z.string().trim().max(30).optional(),
  property_address: z.string().trim().max(200).optional(),
  topic: z.enum(
    TOPICS.map((t) => t.value) as [string, ...string[]],
    "Choose what your message is about.",
  ),
  message: z
    .string()
    .trim()
    .min(
      10,
      "Write a little more so the board can help (at least 10 characters).",
    )
    .max(5000, "Keep your message under 5,000 characters."),
});

export async function sendContactMessage(
  formData: FormData,
): Promise<ContactResult> {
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

  const { error } = await supabaseAdmin.from("contact_messages").insert({
    ...parsed.data,
    phone: parsed.data.phone ?? null,
    property_address: parsed.data.property_address ?? null,
  });

  if (error) {
    console.error("Contact message insert failed", error);
    return {
      ok: false,
      errors: {},
      message:
        "Something went wrong sending your message. Please try again, or email board@springlakefarm.org.",
    };
  }

  return { ok: true };
}
