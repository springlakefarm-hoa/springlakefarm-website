/** Shared pieces for the site's forms, so every form looks and behaves the same. */

export const inputClass =
  "block w-full rounded-sm border border-[#8a9aa3] bg-white px-3 py-2.5 text-[16px] aria-[invalid=true]:border-2 aria-[invalid=true]:border-[#b42318]";
export const labelClass = "mb-1.5 block font-semibold";
export const hintClass = "mt-0 mb-2 text-[14px] text-muted";
export const legendClass = "mb-4 font-serif text-[26px]";
export const submitClass =
  "rounded-sm bg-green px-6 py-3 text-[16px] font-semibold text-white hover:underline aria-disabled:opacity-70";

export type FieldErrors = Partial<Record<string, string>>;

/** The error message under a field, linked to it by id for screen readers. */
export function FieldError({
  name,
  message,
}: {
  name: string;
  message?: string;
}) {
  if (!message) return null;
  return (
    <p
      id={`${name}-error`}
      className="mt-1.5 text-[14px] font-semibold text-[#b42318]"
    >
      <span className="sr-only">Error: </span>
      {message}
    </p>
  );
}

/** aria props that connect a field to its hint and error message. */
export function describedBy(errors: FieldErrors, name: string, hint = false) {
  const ids = [hint && `${name}-hint`, errors[name] && `${name}-error`].filter(
    Boolean,
  );
  return {
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": ids.length ? ids.join(" ") : undefined,
  } as const;
}

/** Box at the top of a form listing every problem, each linking to its field. */
export function ErrorSummary({
  errors,
  labels,
  message,
  failedHeading = "Your message wasn't sent",
  ref,
}: {
  errors: FieldErrors;
  labels: Record<string, string>;
  message?: string;
  /** Heading when the server couldn't save, e.g. "Your request wasn't sent". */
  failedHeading?: string;
  ref: React.Ref<HTMLDivElement>;
}) {
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="alert"
      className="mb-8 rounded-sm border-2 border-[#b42318] p-6 outline-none"
    >
      <h2 className="mb-3 font-sans text-[20px] font-semibold">
        {message ? failedHeading : "Please fix the following"}
      </h2>
      {message && <p>{message}</p>}
      <ul className="mb-0 pl-6">
        {Object.keys(labels)
          .filter((name) => errors[name])
          .map((name) => (
            <li key={name}>
              <a href={`#${name}`}>
                {labels[name]}: {errors[name]}
              </a>
            </li>
          ))}
      </ul>
    </div>
  );
}

/** Hidden from people; catches spam bots that fill in every field. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px]">
      <label htmlFor="website">Leave this empty</label>
      <input
        id="website"
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
      />
    </div>
  );
}
