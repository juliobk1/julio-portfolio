"use client";

import { useActionState } from "react";
import { sendContact, type ContactField, type ContactState } from "@/app/actions/contact";

const initialState: ContactState = { status: "idle" };

const inputClass =
  "mt-2 w-full rounded-lg border border-line bg-bg px-4 py-3 text-[16px] text-ink outline-none transition-colors placeholder:text-muted/70 hover:border-muted/50 focus-visible:border-ink focus-visible:outline-none aria-invalid:border-[#b3261e]";

function Field({
  name,
  label,
  optional,
  state,
  children,
}: {
  name: ContactField;
  label: string;
  optional?: boolean;
  state: ContactState;
  children: React.ReactNode;
}) {
  const error = state.errors?.[name];
  return (
    <div>
      <label htmlFor={`contact-${name}`} className="t-ui text-[14px]">
        {label}
        {optional && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`contact-${name}-error`} className="mt-1.5 text-[14px] text-[#b3261e]">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContact, initialState);

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-xl border border-line bg-bg p-8">
        <p className="t-title">Thanks, your message was sent.</p>
        <p className="t-body mt-2">I’ll get back to you by email soon.</p>
      </div>
    );
  }

  const v = state.values ?? {};
  const invalid = (name: ContactField) =>
    state.errors?.[name]
      ? { "aria-invalid": true, "aria-describedby": `contact-${name}-error` }
      : {};

  return (
    // key remounts the fields with the submitted values after a failed attempt
    <form key={JSON.stringify(v)} action={formAction} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Name" state={state}>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            required
            maxLength={120}
            defaultValue={v.name}
            className={inputClass}
            {...invalid("name")}
          />
        </Field>
        <Field name="email" label="Email" state={state}>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            defaultValue={v.email}
            className={inputClass}
            {...invalid("email")}
          />
        </Field>
      </div>
      <Field name="company" label="Company" optional state={state}>
        <input
          id="contact-company"
          name="company"
          autoComplete="organization"
          maxLength={120}
          defaultValue={v.company}
          className={inputClass}
          {...invalid("company")}
        />
      </Field>
      <Field name="message" label="Message" state={state}>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          maxLength={5000}
          defaultValue={v.message}
          placeholder="A role, a project, or just hello."
          className={`${inputClass} resize-y`}
          {...invalid("message")}
        />
      </Field>

      {/* Honeypot for bots: hidden from people and assistive tech. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {state.message && (
        <p role="alert" className="text-[15px] text-[#b3261e]">
          {state.message}
        </p>
      )}

      <div>
        <button
          type="submit"
          disabled={pending}
          className="t-ui rounded-full bg-ink px-6 py-3.5 text-bg transition-opacity hover:opacity-85 disabled:opacity-60"
        >
          {pending ? "Sending…" : "Send message"}
        </button>
      </div>
    </form>
  );
}
