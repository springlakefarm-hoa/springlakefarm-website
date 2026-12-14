"use server";

import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase-admin";
import {
  AGREEMENTS,
  BUCKET,
  FILE_TYPES,
  MAX_FILE_BYTES,
  MAX_FILES,
  NEEDS_DRAWINGS,
  NOTICE_DAYS,
  PROJECT_TYPES,
  virginiaDate,
} from "./config";
import type { FieldErrors } from "../../components/FormFields";

import { extension, safeFileName, formatDate } from "@/lib/utils";

/* ---------- Step 1: get permission to upload files straight to storage ---------- */

type UploadRequest = { name: string; size: number };
export type PreparedUploads =
  | { ok: true; uploads: { path: string; token: string }[] }
  | { ok: false; error: string };

/**
 * Files go from the browser directly to the private bucket, so large photos
 * don't pass through the site's server (which has a small size limit on Netlify).
 * The server checks each file and hands back a one-time upload token per file.
 */
export async function prepareUploads(
  files: UploadRequest[],
): Promise<PreparedUploads> {
  if (files.length > MAX_FILES) {
    return { ok: false, error: `Attach up to ${MAX_FILES} files.` };
  }

  for (const file of files) {
    if (!FILE_TYPES[extension(file.name)]) {
      return {
        ok: false,
        error: `${file.name}: only JPG, PNG, HEIC and PDF files can be attached.`,
      };
    }
    if (file.size > MAX_FILE_BYTES) {
      return { ok: false, error: `${file.name} is larger than 10 MB.` };
    }
  }

  const folder = `uploads/${crypto.randomUUID()}`;
  const uploads: { path: string; token: string }[] = [];

  for (const [index, file] of files.entries()) {
    const path = `${folder}/${index + 1}-${safeFileName(file.name)}`;
    const { data, error } = await supabaseAdmin.storage
      .from(BUCKET)
      .createSignedUploadUrl(path);
    if (error || !data) {
      return {
        ok: false,
        error: "Your files couldn't be prepared for upload. Please try again.",
      };
    }
    uploads.push({ path: data.path, token: data.token });
  }

  return { ok: true, uploads };
}

/* ---------- Step 2: check and save the request ---------- */

export type SubmitResult =
  | { ok: true; reference: string }
  | { ok: false; errors: FieldErrors; message?: string };

const projectValues = PROJECT_TYPES.map((t) => t.value) as [
  string,
  ...string[],
];
const DATE = /^\d{4}-\d{2}-\d{2}$/;

const schema = z
  .object({
    applicant_name: z.string().trim().min(2, "Enter your full name.").max(120),
    property_address: z
      .string()
      .trim()
      .min(5, "Enter the address of the property.")
      .max(200),
    email: z
      .email("Enter an email address like name@example.com.")
      .trim()
      .max(200),
    phone: z.string().trim().min(7, "Enter a phone number.").max(30),
    alternate_phone: z.string().trim().max(30).optional(),
    is_resubmission: z.enum(
      ["no", "yes"],
      "Tell us whether this is a resubmission.",
    ),
    previous_request: z.string().trim().max(60).optional(),
    project_types: z
      .array(z.enum(projectValues))
      .min(1, "Choose at least one type of project."),
    description: z
      .string()
      .trim()
      .min(
        20,
        "Describe the project in a little more detail (at least 20 characters).",
      )
      .max(5000),
    estimated_start: z.string().regex(DATE, "Enter an estimated start date."),
    estimated_completion: z
      .union([z.literal(""), z.string().regex(DATE)])
      .optional(),
    attachment_paths: z.array(z.string()).max(MAX_FILES),
    signature_name: z.string().trim().min(2, "Type your full name to sign."),
    ...Object.fromEntries(
      AGREEMENTS.map((a) => [
        a.name,
        z.literal("on", "You need to agree to this to submit."),
      ]),
    ),
  })
  .superRefine((data, ctx) => {
    const isStormRepair = data.project_types.includes("storm_repair");
    const earliest = virginiaDate(NOTICE_DAYS);

    if (!isStormRepair && data.estimated_start < earliest) {
      ctx.addIssue({
        code: "custom",
        path: ["estimated_start"],
        message: `Start date must be at least ${NOTICE_DAYS} days from today (${formatDate(earliest)} or later).`,
      });
    }
    if (
      data.estimated_completion &&
      data.estimated_completion < data.estimated_start
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["estimated_completion"],
        message: "Completion date can't be before the start date.",
      });
    }
    if (data.is_resubmission === "yes" && !data.previous_request) {
      ctx.addIssue({
        code: "custom",
        path: ["previous_request"],
        message:
          "Enter your earlier request number, or describe when you submitted it.",
      });
    }
    if (
      data.project_types.some((t) => NEEDS_DRAWINGS.includes(t as never)) &&
      data.attachment_paths.length === 0
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["attachments"],
        message:
          "Fences, decks, sheds and additions need a drawing, survey or plat attached.",
      });
    }
  });

export async function submitRequest(formData: FormData): Promise<SubmitResult> {
  // Hidden field that people never see; bots that fill it get a quiet "success".
  if (formData.get("website")) return { ok: true, reference: "ACC" };

  const input = {
    ...Object.fromEntries(
      [...formData.entries()].filter(
        ([, v]) => typeof v === "string" && v !== "",
      ),
    ),
    project_types: formData.getAll("project_types"),
    attachment_paths: JSON.parse(
      String(formData.get("attachment_paths") || "[]"),
    ),
  };

  const parsed = schema.safeParse(input);
  if (!parsed.success) {
    const errors: FieldErrors = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      errors[key] ??= issue.message;
    }
    return { ok: false, errors };
  }

  const data = parsed.data;

  // Accept only files this form uploaded: one folder, created by prepareUploads.
  const paths = data.attachment_paths;
  if (paths.length > 0) {
    const folder = paths[0].split("/").slice(0, 2).join("/");
    const valid =
      /^uploads\/[0-9a-f-]{36}$/.test(folder) &&
      paths.every((p) => p.startsWith(`${folder}/`));
    const { data: stored } = valid
      ? await supabaseAdmin.storage
          .from(BUCKET)
          .list(folder.split("/")[0] + "/" + folder.split("/")[1])
      : { data: null };
    const storedNames = new Set(
      (stored ?? []).map((f) => `${folder}/${f.name}`),
    );
    if (!valid || !paths.every((p) => storedNames.has(p))) {
      return {
        ok: false,
        errors: {
          attachments:
            "Your files didn't finish uploading. Please attach them again.",
        },
      };
    }
  }

  const { data: row, error } = await supabaseAdmin
    .from("exterior_modification_requests")
    .insert({
      applicant_name: data.applicant_name,
      property_address: data.property_address,
      email: data.email,
      phone: data.phone,
      alternate_phone: data.alternate_phone ?? null,
      is_resubmission: data.is_resubmission === "yes",
      previous_request: data.previous_request ?? null,
      project_types: data.project_types,
      description: data.description,
      estimated_start: data.estimated_start,
      estimated_completion: data.estimated_completion || null,
      attachment_paths: paths,
      agreed_to_terms: true,
      signature_name: data.signature_name,
    })
    .select("request_number")
    .single();

  if (error || !row) {
    console.error("Exterior modification insert failed", error);
    return {
      ok: false,
      errors: {},
      message:
        "Something went wrong saving your request. Please try again, or email it to board@springlakefarm.org.",
    };
  }

  return { ok: true, reference: `ACC-${row.request_number}` };
}
