"use server";

import { site } from "@/content/site";

export type ContactField = "name" | "email" | "company" | "message";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<ContactField, string>>;
  values?: Partial<Record<ContactField, string>>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function field(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function sendContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const values = {
    name: field(formData, "name"),
    email: field(formData, "email"),
    company: field(formData, "company"),
    message: field(formData, "message"),
  };

  // Honeypot: real people never see or fill this field.
  if (field(formData, "website")) {
    return { status: "success" };
  }

  const errors: ContactState["errors"] = {};
  if (!values.name) errors.name = "Please enter your name.";
  else if (values.name.length > 120) errors.name = "Please use a shorter name.";
  if (!EMAIL_RE.test(values.email) || values.email.length > 200)
    errors.email = "Please enter a valid email address.";
  if (values.company.length > 120) errors.company = "Please use a shorter name.";
  if (values.message.length < 10)
    errors.message = "Please write a little more (at least 10 characters).";
  else if (values.message.length > 5000)
    errors.message = "Please keep it under 5,000 characters.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return {
      status: "error",
      message: `The form isn’t connected yet. Please email me at ${site.email}.`,
      values,
    };
  }

  const text = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    values.company ? `Company: ${values.company}` : null,
    "",
    values.message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO ?? site.email],
        reply_to: values.email,
        subject: `Portfolio: message from ${values.name}`.slice(0, 200),
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("Contact form: Resend returned", res.status, await res.text());
      throw new Error(`Resend ${res.status}`);
    }
  } catch (error) {
    console.error("Contact form: sending failed", error);
    return {
      status: "error",
      message: `Something went wrong and your message wasn’t sent. Please try again, or email me at ${site.email}.`,
      values,
    };
  }

  return { status: "success" };
}
