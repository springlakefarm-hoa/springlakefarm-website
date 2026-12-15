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
import { sendContactMessage } from "./actions";
import { TOPICS } from "./topics";

const LABELS = {
  name: "Your name",
  email: "Email",
  phone: "Phone",
  property_address: "Your address",
  topic: "What it's about",
  message: "Message",
};

export default function ContactForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState<string>();
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  const hasErrors = Object.keys(errors).length > 0 || Boolean(message);

  useEffect(() => {
    if (sent) successRef.current?.focus();
    else if (hasErrors) summaryRef.current?.focus();
  }, [sent, hasErrors, errors, message]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setMessage(undefined);

    try {
      const result = await sendContactMessage(
        new FormData(event.currentTarget),
      );
      if (result.ok) {
        setErrors({});
        setSent(true);
      } else {
        setErrors(result.errors);
        setMessage(result.message);
      }
    } catch {
      setMessage(
        "Your message couldn't be sent. Check your connection and try again, or email board@springlakefarm.org.",
      );
    } finally {
      setPending(false);
    }
  }

  if (sent) {
    return (
      <div className="rounded-sm border-2 border-green bg-tint p-7.5">
        <h2 ref={successRef} tabIndex={-1} className="mb-3 outline-none">
          Thanks, your message was sent
        </h2>
        <p className="mb-0">
          A board member will reply by email. The board is all volunteers, so
          please allow a few days.
        </p>
      </div>
    );
  }

  const field = (name: string, hint = false) => describedBy(errors, name, hint);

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

      <div className="mb-5 grid grid-cols-2 gap-5 mobile:grid-cols-1">
        <div>
          <label htmlFor="name" className={labelClass}>
            Your name
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            className={inputClass}
            {...field("name")}
          />
          <FieldError name="name" message={errors.name} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={inputClass}
            {...field("email")}
          />
          <FieldError name="email" message={errors.email} />
        </div>
      </div>

      <div className="mb-5 grid grid-cols-2 gap-5 mobile:grid-cols-1">
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={inputClass}
            {...field("phone")}
          />
          <FieldError name="phone" message={errors.phone} />
        </div>
        <div>
          <label htmlFor="property_address" className={labelClass}>
            Your address{" "}
            <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="property_address"
            name="property_address"
            autoComplete="street-address"
            className={inputClass}
            {...field("property_address")}
          />
          <FieldError
            name="property_address"
            message={errors.property_address}
          />
        </div>
      </div>

      <div className="mb-5">
        <label htmlFor="topic" className={labelClass}>
          What&apos;s it about?
        </label>
        <select
          id="topic"
          name="topic"
          defaultValue=""
          className={inputClass}
          {...field("topic")}
        >
          <option value="" disabled>
            Choose one
          </option>
          {TOPICS.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <FieldError name="topic" message={errors.topic} />
      </div>

      <div className="mb-8">
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <p id="message-hint" className={hintClass}>
          Include any details that will help, like a street or a date.
        </p>
        <textarea
          id="message"
          name="message"
          rows={7}
          className={inputClass}
          {...field("message", true)}
        />
        <FieldError name="message" message={errors.message} />
      </div>

      <button type="submit" aria-disabled={pending} className={submitClass}>
        {pending ? "Sending…" : "Send message"}
      </button>
      <p aria-live="polite" className="sr-only">
        {pending ? "Sending your message, please wait." : ""}
      </p>
    </form>
  );
}
