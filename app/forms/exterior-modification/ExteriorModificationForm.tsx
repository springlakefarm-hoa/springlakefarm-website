"use client";

import { useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabase";
import { extension } from "@/lib/utils";
import { prepareUploads, submitRequest } from "./actions";
import {
  AGREEMENTS,
  BUCKET,
  FILE_TYPES,
  MAX_FILES,
  NOTICE_DAYS,
  PROJECT_TYPES,
  virginiaDate,
} from "./config";
import {
  ErrorSummary,
  FieldError,
  Honeypot,
  describedBy,
  hintClass,
  inputClass,
  labelClass,
  legendClass,
  submitClass,
  type FieldErrors,
} from "../../components/FormFields";

/** Labels for the error summary, in the order fields appear on the page. */
const FIELD_LABELS: Record<string, string> = {
  applicant_name: "Your name",
  property_address: "Property address",
  email: "Email",
  phone: "Phone",
  alternate_phone: "Other phone",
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
      const ext = extension(file.name);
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

  const described = (name: string, hint = false) =>
    describedBy(errors, name, hint);

  if (reference) {
    return (
      <div className="rounded-sm border-2 border-green bg-tint p-7.5">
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
    <form onSubmit={handleSubmit} noValidate>
      {hasErrors && (
        <ErrorSummary
          ref={summaryRef}
          errors={errors}
          labels={FIELD_LABELS}
          message={message}
          failedHeading="Your request wasn't sent"
        />
      )}

      <Honeypot />

      <fieldset className="mb-10 border-0 p-0">
        <legend className={legendClass}>About you</legend>

        <div className="mb-5">
          <label htmlFor="applicant_name" className={labelClass}>
            Your name
          </label>
          <input
            id="applicant_name"
            name="applicant_name"
            autoComplete="name"
            className={inputClass}
            {...described("applicant_name")}
          />
          <FieldError name="applicant_name" message={errors.applicant_name} />
        </div>

        <div className="mb-5">
          <label htmlFor="property_address" className={labelClass}>
            Address of the property
          </label>
          <input
            id="property_address"
            name="property_address"
            autoComplete="street-address"
            className={inputClass}
            {...described("property_address")}
          />
          <FieldError
            name="property_address"
            message={errors.property_address}
          />
        </div>

        <div className="mb-5">
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <p id="email-hint" className={hintClass}>
            The committee will send its decision here.
          </p>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={inputClass}
            {...described("email", true)}
          />
          <FieldError name="email" message={errors.email} />
        </div>

        <div className="grid grid-cols-2 gap-5 mobile:grid-cols-1">
          <div>
            <label htmlFor="phone" className={labelClass}>
              Phone
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              className={inputClass}
              {...described("phone")}
            />
            <FieldError name="phone" message={errors.phone} />
          </div>
          <div>
            <label htmlFor="alternate_phone" className={labelClass}>
              Other phone{" "}
              <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              id="alternate_phone"
              name="alternate_phone"
              type="tel"
              className={inputClass}
              {...described("alternate_phone")}
            />
            <FieldError
              name="alternate_phone"
              message={errors.alternate_phone}
            />
          </div>
        </div>
      </fieldset>

      <fieldset className="mb-10 border-0 p-0">
        <legend className={legendClass}>Your project</legend>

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
            <label htmlFor="previous_request" className={labelClass}>
              Earlier request number or date
            </label>
            <p id="previous_request-hint" className={hintClass}>
              For example, ACC-12, or roughly when you sent it.
            </p>
            <input
              id="previous_request"
              name="previous_request"
              className={inputClass}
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
          <p id="project_types-hint" className={hintClass}>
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
          <label htmlFor="description" className={labelClass}>
            Describe the project
          </label>
          <p id="description-hint" className={hintClass}>
            What you&apos;re changing, materials, colors, and where on your lot.
          </p>
          <textarea
            id="description"
            name="description"
            rows={6}
            className={inputClass}
            {...described("description", true)}
          />
          <FieldError name="description" message={errors.description} />
        </div>

        <fieldset className="border-0 p-0">
          <legend className="mb-1.5 font-semibold">
            When will the work happen?
          </legend>
          <p id="dates-hint" className={hintClass}>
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
                className={inputClass}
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
                className={inputClass}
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
        <legend className={legendClass}>Drawings, photos and permits</legend>
        <label htmlFor="attachments" className={labelClass}>
          Attach files
        </label>
        <p id="attachments-hint" className={hintClass}>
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
          className="block w-full text-[16px] file:mr-4 file:rounded-sm file:border file:border-field file:bg-white file:px-4 file:py-2.5 file:font-semibold"
          {...described("attachments", true)}
        />
        <FieldError name="attachments" message={errors.attachments} />
        <p className="mt-4 mb-0 rounded-sm bg-mist p-4 text-[14px]">
          <strong>Digging?</strong> Call Miss Utility at{" "}
          <a href="tel:811">811</a> or{" "}
          <a href="tel:+18005527001">(800) 552-7001</a> to have utility lines
          marked before you start.
        </p>
      </fieldset>

      <fieldset className="mb-10 border-0 p-0">
        <legend className={legendClass}>Agreement and signature</legend>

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
          <label htmlFor="signature_name" className={labelClass}>
            Type your full name to sign
          </label>
          <p id="signature_name-hint" className={hintClass}>
            This counts as your signature, dated today.
          </p>
          <input
            id="signature_name"
            name="signature_name"
            autoComplete="name"
            className={inputClass}
            {...described("signature_name", true)}
          />
          <FieldError name="signature_name" message={errors.signature_name} />
        </div>
      </fieldset>

      <button type="submit" aria-disabled={pending} className={submitClass}>
        {pending ? "Sending your request…" : "Submit request"}
      </button>
      <p aria-live="polite" className="sr-only">
        {pending ? "Sending your request, please wait." : ""}
      </p>
    </form>
  );
}
