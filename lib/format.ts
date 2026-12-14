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
