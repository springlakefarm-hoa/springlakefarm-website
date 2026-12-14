/** Shared by the form (browser) and the submit action (server). */

export const BUCKET = "acc-attachments";

export const MAX_FILES = 8;
export const MAX_FILE_BYTES = 10 * 1024 * 1024; // matches the bucket's 10 MB limit
export const NOTICE_DAYS = 30;

/** File types the bucket accepts, by extension (iPhones sometimes send HEIC with no type). */
export const FILE_TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  heic: "image/heic",
  pdf: "application/pdf",
};

export const PROJECT_TYPES = [
  { value: "roof", label: "Roof" },
  { value: "siding", label: "Siding" },
  { value: "windows_doors", label: "Windows or doors" },
  { value: "shutters_trim", label: "Shutters or trim" },
  { value: "paint_color", label: "Exterior paint or color" },
  { value: "fence", label: "Fence" },
  { value: "deck_patio_porch", label: "Deck, patio or porch" },
  { value: "shed", label: "Shed or outbuilding" },
  { value: "addition", label: "Addition or sunroom" },
  { value: "landscaping", label: "Landscaping or hardscaping" },
  { value: "lamppost", label: "Lamppost" },
  { value: "storm_repair", label: "Storm damage repair" },
  { value: "other", label: "Something else" },
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number]["value"];

/** Projects that add or change a structure need drawings, a survey or a plat. */
export const NEEDS_DRAWINGS: ProjectType[] = [
  "fence",
  "deck_patio_porch",
  "shed",
  "addition",
];

/** The four agreements from the paper form, in plain language. */
export const AGREEMENTS = [
  {
    name: "agree_wait",
    text: "I won't start any work until I receive written approval from the ACC. If I make changes without approval, I'm in default of the covenants and must restore my property at my own expense, including any legal fees.",
  },
  {
    name: "agree_county",
    text: "I understand ACC approval doesn't mean my project meets Stafford County building or zoning codes, and doesn't waive any county requirement.",
  },
  {
    name: "agree_inspection",
    text: "I agree that ACC members may, with notice and at a reasonable time, visit my property to inspect the proposed change, the work in progress and the finished project.",
  },
  {
    name: "agree_expiry",
    text: "I understand approval expires if work hasn't started within 180 days of approval, or isn't finished within 180 days after that.",
  },
] as const;

/** Today's date in Virginia as YYYY-MM-DD, plus a number of days. */
export function virginiaDate(addDays = 0) {
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
  }).format(new Date());
  const date = new Date(`${today}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + addDays);
  return date.toISOString().slice(0, 10);
}

export type FieldErrors = Partial<Record<string, string>>;
