/**
 * One-time load of the archived HOA files into Supabase.
 *
 * Uploads each file in content-archive/ to the "documents" storage bucket
 * under a clean path, and creates (or updates) its row in public.documents.
 * Safe to run more than once: existing files and rows are overwritten, not duplicated.
 *
 * Run from the project root:
 *   node --env-file=.env.local scripts/seed-documents.mjs
 */
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const secretKey = process.env.SUPABASE_SECRET_KEY;

if (!url || !secretKey) {
  console.error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SECRET_KEY in .env.local",
  );
  process.exit(1);
}

// The secret key bypasses row level security. It is only ever used from this
// script on your own machine, never in the website code.
const supabase = createClient(url, secretKey, {
  auth: { persistSession: false },
});

const ARCHIVE = "content-archive";
const BUCKET = "documents";

const CONTENT_TYPES = {
  pdf: "application/pdf",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

/** Every archived file: where it came from, where it goes, and what residents see. */
const documents = [
  // Governing documents
  {
    source: "2021 SLF Covenants.pdf",
    path: "governing/declaration-of-covenants-2021.pdf",
    title: "Declaration of Covenants (2021)",
    description:
      "The HOA's restrictive covenants are in Article VIII, starting on page 7.",
    category: "governing",
    sort_order: 1,
  },
  {
    source: "2021_HOA_ByLaws_updated.pdf",
    path: "governing/bylaws-2021.pdf",
    title: "By-Laws (2021)",
    description: "How the association and its board are run.",
    category: "governing",
    sort_order: 2,
  },
  {
    source: "SLF~By-Law~Attachment_6OYK1IT3SB1xtMi0ljVp.pdf",
    path: "governing/bylaws-attachment.pdf",
    title: "By-Laws attachment",
    description: null,
    category: "governing",
    sort_order: 3,
  },

  // Forms (printable versions; online forms come later)
  {
    source: "FORM Application for Exterior Modification.docx",
    path: "forms/exterior-modification-request.docx",
    title: "Exterior Modification Request",
    description:
      "Required before any exterior change. Submit at least 30 days before work starts.",
    category: "form",
    sort_order: 1,
  },
  {
    source: "SLF_Pavilion_Reservation.pdf",
    path: "forms/pavilion-reservation.pdf",
    title: "Lake Pavilion Reservation",
    description: null,
    category: "form",
    sort_order: 2,
  },
  {
    source: "FORM Lease Notification.pdf",
    path: "forms/lease-notification-form.pdf",
    title: "Lease Notification",
    description: "Let the board know when a home is rented.",
    category: "form",
    sort_order: 3,
  },
  {
    // The old site linked two different lease files under one title.
    // Kept unpublished until the board confirms which one is current.
    source: "Lease Notification.pdf",
    path: "forms/lease-notification-alt.pdf",
    title: "Lease Notification (alternate version)",
    description: null,
    category: "form",
    sort_order: 4,
    is_published: false,
  },
  {
    source: "slf_Disclosure.pdf",
    path: "forms/disclosure-packet-request.pdf",
    title: "Disclosure Packet Request",
    description:
      "For home sales. $50 with 30 days' notice, $100 with 14 to 29 days' notice. Requests with less than 14 days' notice can't be filled.",
    category: "form",
    sort_order: 5,
  },
  {
    source: "Proxy Form generic.pdf",
    path: "forms/proxy-form.pdf",
    title: "Proxy Form",
    description:
      "If you can't attend the Annual Meeting, name someone to vote for you.",
    category: "form",
    sort_order: 6,
  },

  // Surveys of the common areas
  {
    source: "PARCEL 1-A  SECTION ONE P 24 x 36 BASE draft (1).pdf",
    path: "maps/survey-parcel-1a-section-one.pdf",
    title: "Common area survey: Parcel 1-A, Section One (2016 draft)",
    description: null,
    category: "survey",
    sort_order: 1,
  },
  {
    source: "PARCEL 2A  SECTION TWO P 18 x 24 BASE draft (1).pdf",
    path: "maps/survey-parcel-2a-section-two.pdf",
    title: "Common area survey: Parcel 2A, Section Two (2016 draft)",
    description: null,
    category: "survey",
    sort_order: 2,
  },
  {
    source: "PARCEL 1-E SECTION FOUR P HLS draft(1).pdf",
    path: "maps/survey-parcel-1e-section-four.pdf",
    title: "Common area survey: Parcel 1-E, Section Four (2016 draft)",
    description: null,
    category: "survey",
    sort_order: 3,
  },

  // Neighborhood maps, downloaded from the old site into content-archive/
  {
    source: "SLFCommonArea.pdf",
    path: "maps/lake-area.pdf",
    title: "Lake Area",
    description: null,
    category: "map",
    sort_order: 1,
  },
  {
    source: "DryPond.pdf",
    path: "maps/dry-pond-area.pdf",
    title: "Dry Pond Area",
    description: null,
    category: "map",
    sort_order: 2,
  },
  {
    source: "SpringLakeMapCommon.pdf",
    path: "maps/neighborhood-sketch-common-areas.pdf",
    title: "Neighborhood Sketch with Common Areas Marked",
    description: null,
    category: "map",
    sort_order: 3,
  },

  // News: newest first
  {
    source: "2025+SLF+HOA+Fall+Newsletter.pdf",
    path: "news/2025-fall-newsletter.pdf",
    title: "Fall 2025 Newsletter",
    description: null,
    category: "newsletter",
    sort_order: 1,
  },
  {
    source: "SLF_2024_AnnualMeeting_Minutes.docx",
    path: "news/2024-annual-meeting-minutes.docx",
    title: "2024 Annual Meeting Minutes",
    description: null,
    category: "minutes",
    sort_order: 2,
  },
  {
    source: "SLF_SpringLetter_2021.docx",
    path: "news/2021-spring-letter.docx",
    title: "Spring 2021 Letter",
    description: null,
    category: "letter",
    sort_order: 3,
  },
];

let failures = 0;

for (const doc of documents) {
  const sourcePath = path.join(ARCHIVE, doc.source);
  const fileType = path.extname(doc.path).slice(1);

  try {
    const [body, info] = await Promise.all([
      readFile(sourcePath),
      stat(sourcePath),
    ]);

    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(doc.path, body, {
        contentType: CONTENT_TYPES[fileType],
        upsert: true,
      });
    if (uploadError) throw uploadError;

    const { error: rowError } = await supabase.from("documents").upsert(
      {
        title: doc.title,
        description: doc.description,
        category: doc.category,
        file_path: doc.path,
        file_type: fileType,
        file_size_bytes: info.size,
        is_published: doc.is_published ?? true,
        sort_order: doc.sort_order,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "file_path" },
    );
    if (rowError) throw rowError;

    console.log(`✓ ${doc.title}`);
  } catch (error) {
    failures += 1;
    console.error(`✗ ${doc.title} (${doc.source}): ${error.message}`);
  }
}

console.log(
  `\n${documents.length - failures} of ${documents.length} documents loaded.`,
);
process.exit(failures ? 1 : 0);
