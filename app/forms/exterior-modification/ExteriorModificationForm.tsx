"use client";

import { useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabase";
import { prepareUploads, submitRequest } from "./actions";
import {
  AGREEMENTS,
  BUCKET,
  FILE_TYPES,
  MAX_FILES,
  NOTICE_DAYS,
  PROJECT_TYPES,
  virginiaDate,
  type FieldErrors,
} from "./config";

const input =
  "block w-full rounded-sm border border-[#8a9aa3] bg-white px-3 py-2.5 text-[16px] aria-[invalid=true]:border-2 aria-[invalid=true]:border-[#b42318]";
const errorText = "mt-1.5 text-[14px] font-semibold text-[#b42318]";
const hintText = "mt-0 mb-2 text-[14px] text-muted";

/** Labels for the error summary, in the order fields appear on the page. */
const FIELD_LABELS: Record<string, string> = {
  applicant_name: "Your name",
  property_address: "Property address",
  email: "Email",
  phone: "Phone",
  is_resubmission: "First submission or resubmission",
  previous_request: "Earlier request",
  project_types: "Type of project",
  description: "Project description",
  estimated_start: "Estimated start date",
  estimated_completion: "Estimated completion date",
  attachments: "Drawings, photos and permits",
  ...Object.fromEntries(
    AGREEMENTS.map((a, i) => [a.name, `Agreement ${i + 1}`]),
  ),
  signature_name: "Signature",
};

/** The error message under a field, linked to it by id for screen readers. */
function FieldError({ name, message }: { name: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={`${name}-error`} className={errorText}>
      <span className="sr-only">Error: </span>
      {message}
    </p>
  );
}

export default function ExteriorModificationForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState<string>();
  const [pending, setPending] = useState(false);
  const [reference, setReference] = useState<string>();
  const [resubmission, setResubmission] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  // Remember files already uploaded, so fixing a typo doesn't upload them again.
  const uploaded = useRef<{ key: string; paths: string[] } | null>(null);

  const earliestStart = virginiaDate(NOTICE_DAYS);
  const hasErrors = Object.keys(errors).length > 0 || Boolean(message);

  // Move keyboard and screen-reader focus to the error list or the confirmation.
  useEffect(() => {
    if (reference) successRef.current?.focus();
    else if (hasErrors) summaryRef.current?.focus();
  }, [reference, hasErrors, errors, message]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setMessage(undefined);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const files = Array.from(
      (form.elements.namedItem("attachments") as HTMLInputElement).files ?? [],
    );
    formData.delete("attachments");

    try {
      const paths = await uploadFiles(files);
      if (!paths.ok) {
        setErrors({ attachments: paths.error });
        return;
      }
      formData.set("attachment_paths", JSON.stringify(paths.paths));

      const result = await submitRequest(formData);
      if (result.ok) {
        setErrors({});
        setReference(result.reference);
      } else {
        setErrors(result.errors);
        setMessage(result.message);
      }
    } catch {
      setMessage(
        "Your request couldn't be sent. Check your connection and try again, or email board@springlakefarm.org.",
      );
    } finally {
      setPending(false);
    }
  }

  async function uploadFiles(
    files: File[],
  ): Promise<{ ok: true; paths: string[] } | { ok: false; error: string }> {
    if (files.length === 0) return { ok: true, paths: [] };

    const key = files
      .map((f) => `${f.name}:${f.size}:${f.lastModified}`)
      .join("|");
    if (uploaded.current?.key === key)
      return { ok: true, paths: uploaded.current.paths };

    const prepared = await prepareUploads(
      files.map((f) => ({ name: f.name, size: f.size })),
    );
    if (!prepared.ok) return prepared;

    for (const [index, file] of files.entries()) {
      const { path, token } = prepared.uploads[index];
      const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
      const { error } = await supabase.storage
        .from(BUCKET)
        .uploadToSignedUrl(path, token, file, { contentType: FILE_TYPES[ext] });
      if (error)
        return {
          ok: false,
          error: `${file.name} didn't upload. Please try again.`,
        };
    }

    const paths = prepared.uploads.map((u) => u.path);
    uploaded.current = { key, paths };
    return { ok: true, paths };
  }

  /** Props that connect a field to its hint and error message. */
  function described(name: string, hint = false) {
    const ids = [
      hint && `${name}-hint`,
      errors[name] && `${name}-error`,
    ].filter(Boolean);
    return {
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": ids.length ? ids.join(" ") : undefined,
    };
  }

  if (reference) {
    return (
      <div className="rounded-sm border-2 border-green bg-[#f0f5f3] p-7.5">
        <h2 ref={successRef} tabIndex={-1} className="mb-3 outline-none">
          Request {reference} received
        </h2>
        <p>
          Thank you. The Architectural Control Committee will review your
          request and contact you by email. Please keep your reference number,{" "}
          <strong>{reference}</strong>, for any questions.
        </p>
        <p className="mb-0">
          <strong>
            Don&apos;t start work until you have written approval.
          </strong>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-180">
      {hasErrors && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="mb-8 rounded-sm border-2 border-[#b42318] p-6 outline-none"
        >
          <h2 className="mb-3 font-sans text-[20px] font-semibold">
            {message ? "Your request wasn't sent" : "Please fix the following"}
          </h2>
          {message && <p>{message}</p>}
          <ul className="mb-0 pl-6">
            {Object.keys(FIELD_LABELS)
              .filter((name) => errors[name])
              .map((name) => (
                <li key={name}>
                  <a href={`#${name}`}>
                    {FIELD_LABELS[name]}: {errors[name]}
                  </a>
                </li>
              ))}
          </ul>
        </div>
      )}

      {/* Hidden from people; catches spam bots that fill in every field. */}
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

      <fieldset className="mb-10 border-0 p-0">
        <legend className="mb-4 font-serif text-[26px]">About you</legend>

        <div className="mb-5">
          <label
            htmlFor="applicant_name"
            className="mb-1.5 block font-semibold"
          >
            Your name
          </label>
          <input
            id="applicant_name"
            name="applicant_name"
            autoComplete="name"
            className={input}
            {...described("applicant_name")}
          />
          <FieldError name="applicant_name" message={errors.applicant_name} />
        </div>

        <div className="mb-5">
          <label
            htmlFor="property_address"
            className="mb-1.5 block font-semibold"
          >
            Address of the property
          </label>
          <input
            id="property_address"
            name="property_address"
            autoComplete="street-address"
            className={input}
            {...described("property_address")}
          />
          <FieldError
            name="property_address"
            message={errors.property_address}
          />
        </div>

        <div className="mb-5">
          <label htmlFor="email" className="mb-1.5 block font-semibold">
            Email
          </label>
          <p id="email-hint" className={hintText}>
            The committee will send its decision here.
          </p>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={input}
            {...described("email", true)}
          />
          <FieldError name="email" message={errors.email} />
        </div>

        <div className="grid grid-cols-2 gap-5 mobile:grid-cols-1">
          <div>
            <label htmlFor="phone" className="mb-1.5 block font-semibold">
              Phone
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              className={input}
              {...described("phone")}
            />
            <FieldError name="phone" message={errors.phone} />
          </div>
          <div>
            <label
              htmlFor="alternate_phone"
              className="mb-1.5 block font-semibold"
            >
              Other phone{" "}
              <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              id="alternate_phone"
              name="alternate_phone"
              type="tel"
              className={input}
            />
          </div>
        </div>
      </fieldset>

      <fieldset className="mb-10 border-0 p-0">
        <legend className="mb-4 font-serif text-[26px]">Your project</legend>

        <fieldset
          id="is_resubmission"
          className="mb-5 border-0 p-0"
          {...described("is_resubmission")}
        >
          <legend className="mb-2 font-semibold">
            Is this a first submission or a resubmission?
          </legend>
          <label className="mb-2 flex items-center gap-3">
            <input
              type="radio"
              name="is_resubmission"
              value="no"
              defaultChecked
              className="size-5"
              onChange={() => setResubmission(false)}
            />
            First submission
          </label>
          <label className="flex items-center gap-3">
            <input
              type="radio"
              name="is_resubmission"
              value="yes"
              className="size-5"
              onChange={() => setResubmission(true)}
            />
            Resubmission of an earlier request
          </label>
          <FieldError name="is_resubmission" message={errors.is_resubmission} />
        </fieldset>

        {resubmission && (
          <div className="mb-5">
            <label
              htmlFor="previous_request"
              className="mb-1.5 block font-semibold"
            >
              Earlier request number or date
            </label>
            <p id="previous_request-hint" className={hintText}>
              For example, ACC-12, or roughly when you sent it.
            </p>
            <input
              id="previous_request"
              name="previous_request"
              className={input}
              {...described("previous_request", true)}
            />
            <FieldError
              name="previous_request"
              message={errors.previous_request}
            />
          </div>
        )}

        <fieldset
          id="project_types"
          className="mb-5 border-0 p-0"
          {...described("project_types", true)}
        >
          <legend className="mb-1.5 font-semibold">Type of project</legend>
          <p id="project_types-hint" className={hintText}>
            Choose all that apply.
          </p>
          <div className="grid grid-cols-2 gap-x-5 gap-y-2 mobile:grid-cols-1">
            {PROJECT_TYPES.map(({ value, label }) => (
              <label key={value} className="flex items-center gap-3">
                <input
                  type="checkbox"
                  name="project_types"
                  value={value}
                  className="size-5 shrink-0"
                />
                {label}
              </label>
            ))}
          </div>
          <FieldError name="project_types" message={errors.project_types} />
        </fieldset>

        <div className="mb-5">
          <label htmlFor="description" className="mb-1.5 block font-semibold">
            Describe the project
          </label>
          <p id="description-hint" className={hintText}>
            What you&apos;re changing, materials, colors, and where on your lot.
          </p>
          <textarea
            id="description"
            name="description"
            rows={6}
            className={input}
            {...described("description", true)}
          />
          <FieldError name="description" message={errors.description} />
        </div>

        <fieldset className="border-0 p-0">
          <legend className="mb-1.5 font-semibold">
            When will the work happen?
          </legend>
          <p id="dates-hint" className={hintText}>
            Start at least {NOTICE_DAYS} days from today, except storm repairs.
          </p>
          <div className="grid grid-cols-2 gap-5 mobile:grid-cols-1">
            <div>
              <label htmlFor="estimated_start" className="mb-1.5 block">
                Estimated start date
              </label>
              <input
                id="estimated_start"
                name="estimated_start"
                type="date"
                min={virginiaDate()}
                className={input}
                aria-invalid={errors.estimated_start ? true : undefined}
                aria-describedby={
                  errors.estimated_start
                    ? "dates-hint estimated_start-error"
                    : "dates-hint"
                }
              />
              <FieldError
                name="estimated_start"
                message={errors.estimated_start}
              />
            </div>
            <div>
              <label htmlFor="estimated_completion" className="mb-1.5 block">
                Estimated completion{" "}
                <span className="text-muted">(optional)</span>
              </label>
              <input
                id="estimated_completion"
                name="estimated_completion"
                type="date"
                min={earliestStart}
                className={input}
                {...described("estimated_completion")}
              />
              <FieldError
                name="estimated_completion"
                message={errors.estimated_completion}
              />
            </div>
          </div>
        </fieldset>
      </fieldset>

      <fieldset className="mb-10 border-0 p-0">
        <legend className="mb-4 font-serif text-[26px]">
          Drawings, photos and permits
        </legend>
        <label htmlFor="attachments" className="mb-1.5 block font-semibold">
          Attach files
        </label>
        <p id="attachments-hint" className={hintText}>
          Required for fences, decks, sheds and additions: a drawing, survey or
          plat showing where it goes. Include your Stafford County building
          permit if the county requires one. Up to {MAX_FILES} files, JPG, PNG,
          HEIC or PDF, 10 MB each.
        </p>
        <input
          id="attachments"
          name="attachments"
          type="file"
          multiple
          accept=".jpg,.jpeg,.png,.heic,.pdf,image/jpeg,image/png,image/heic,application/pdf"
          className="block w-full text-[16px] file:mr-4 file:rounded-sm file:border file:border-[#8a9aa3] file:bg-white file:px-4 file:py-2.5 file:font-semibold"
          {...described("attachments", true)}
        />
        <FieldError name="attachments" message={errors.attachments} />
        <p className="mt-4 mb-0 rounded-sm bg-[#eaf0f4] p-4 text-[14px]">
          <strong>Digging?</strong> Call Miss Utility at{" "}
          <a href="tel:811">811</a> or{" "}
          <a href="tel:+18005527001">(800) 552-7001</a> to have utility lines
          marked before you start.
        </p>
      </fieldset>

      <fieldset className="mb-10 border-0 p-0">
        <legend className="mb-4 font-serif text-[26px]">
          Agreement and signature
        </legend>

        {AGREEMENTS.map(({ name, text }) => (
          <div key={name} className="mb-4">
            <label className="flex items-start gap-3">
              <input
                id={name}
                type="checkbox"
                name={name}
                className="mt-1 size-5 shrink-0"
                {...described(name)}
              />
              <span>{text}</span>
            </label>
            <FieldError name={name} message={errors[name]} />
          </div>
        ))}

        <div className="mt-6">
          <label
            htmlFor="signature_name"
            className="mb-1.5 block font-semibold"
          >
            Type your full name to sign
          </label>
          <p id="signature_name-hint" className={hintText}>
            This counts as your signature, dated today.
          </p>
          <input
            id="signature_name"
            name="signature_name"
            autoComplete="name"
            className={input}
            {...described("signature_name", true)}
          />
          <FieldError name="signature_name" message={errors.signature_name} />
        </div>
      </fieldset>

      <button
        type="submit"
        aria-disabled={pending}
        className="rounded-sm bg-green px-6 py-3 text-[16px] font-semibold text-white hover:underline aria-disabled:opacity-70"
      >
        {pending ? "Sending your request…" : "Submit request"}
      </button>
      <p aria-live="polite" className="sr-only">
        {pending ? "Sending your request, please wait." : ""}
      </p>
    </form>
  );
}
