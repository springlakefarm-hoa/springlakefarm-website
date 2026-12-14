/** "PDF, 1.2 MB" or "Word, 48 KB", so residents know what they're opening. */
export function fileLabel(type: string, bytes: number | null) {
  const kind = type === "docx" ? "Word" : type.toUpperCase();
  if (!bytes) return kind;
  const size =
    bytes >= 1_000_000
      ? `${(bytes / 1_000_000).toFixed(1)} MB`
      : `${Math.max(1, Math.round(bytes / 1000))} KB`;
  return `${kind}, ${size}`;
}

/** Turns a heading into an id-safe slug: "Everyday tasks" → "everyday-tasks". */
export function slug(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export function extension(name: string) {
  return name.split(".").pop()?.toLowerCase() ?? "";
}

export function safeFileName(name: string) {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9.]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(-80) || "file"
  );
}

export function formatDate(isoDate: string) {
  return new Date(`${isoDate}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
