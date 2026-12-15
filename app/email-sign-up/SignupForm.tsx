"use client";

import { useEffect, useRef, useState } from "react";
import {
  ErrorSummary,
  FieldError,
  Honeypot,
  describedBy,
  hintClass,
  inputClass,
  labelClass,
  submitClass,
  type FieldErrors,
} from "../components/FormFields";
import { subscribe } from "./actions";

const LABELS = {
  email: "Email",
  name: "Your name",
  property_address: "Your address",
};

export default function SignupForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState<string>();
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  const hasErrors = Object.keys(errors).length > 0 || Boolean(message);

  useEffect(() => {
    if (done) successRef.current?.focus();
    else if (hasErrors) summaryRef.current?.focus();
  }, [done, hasErrors, errors, message]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setMessage(undefined);

    try {
      const result = await subscribe(new FormData(event.currentTarget));
      if (result.ok) {
        setErrors({});
        setDone(true);
      } else {
        setErrors(result.errors);
        setMessage(result.message);
      }
    } catch {
      setMessage(
        "You couldn't be signed up. Check your connection and try again.",
      );
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-sm border-2 border-green bg-tint p-7.5">
        <h2 ref={successRef} tabIndex={-1} className="mb-3 outline-none">
          You&apos;re on the list
        </h2>
        <p className="mb-0">
          You&apos;ll get HOA news, meeting notices and reminders by email.
          Every email has a link to unsubscribe.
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
          labels={LABELS}
          message={message}
        />
      )}
      <Honeypot />

      <div className="mb-5">
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          className={inputClass}
          {...describedBy(errors, "email")}
        />
        <FieldError name="email" message={errors.email} />
      </div>

      <div className="mb-5">
        <label htmlFor="name" className={labelClass}>
          Your name <span className="font-normal text-muted">(optional)</span>
        </label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          className={inputClass}
          {...describedBy(errors, "name")}
        />
        <FieldError name="name" message={errors.name} />
      </div>

      <div className="mb-8">
        <label htmlFor="property_address" className={labelClass}>
          Your address{" "}
          <span className="font-normal text-muted">(optional)</span>
        </label>
        <p id="property_address-hint" className={hintClass}>
          Helps the board know which homes are on the list.
        </p>
        <input
          id="property_address"
          name="property_address"
          autoComplete="street-address"
          className={inputClass}
          {...describedBy(errors, "property_address", true)}
        />
        <FieldError name="property_address" message={errors.property_address} />
      </div>

      <button type="submit" aria-disabled={pending} className={submitClass}>
        {pending ? "Signing you up…" : "Sign up"}
      </button>
      <p aria-live="polite" className="sr-only">
        {pending ? "Signing you up, please wait." : ""}
      </p>
    </form>
  );
}
