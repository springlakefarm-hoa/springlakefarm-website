/** Class strings shared across pages, so the same pieces look identical everywhere. */

/** Centered page width and side padding, shared by header, footer and content. */
export const container = "mx-auto max-w-290 px-8 mobile:px-5.5";

/** The content area below a PageHeader. */
export const pageBody = `${container} py-11.5 mobile:py-8.5`;

/** Main column plus side panel; one column on phones. */
export const withSidePanel = `${pageBody} grid grid-cols-[1.5fr_1fr] gap-18 mobile:grid-cols-1 mobile:gap-8`;

/** Small uppercase label above a page title. */
export const eyebrowClass =
  "text-[12px] font-[650] tracking-[2px] text-on-ink-accent uppercase";

export const primaryButton =
  "inline-block rounded-sm bg-green px-5 py-2.75 text-[14px] font-semibold text-white no-underline hover:underline";

/** Shaded box in a side panel. */
export const panel = "rounded-sm bg-tint p-6";
export const panelHeading = "mb-2 font-sans text-[20px] font-semibold";

/** Heading for the plain sections under a side-panel box. */
export const sideHeading = "mb-2 font-sans text-[18px] font-semibold";
