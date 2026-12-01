/**
 * Contact form contract shared by the client form and the API route.
 * Validation runs in both places; the server is the authority.
 */

export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  organization: 120,
  message: 2000,
  messageMin: 10,
} as const;

export const CONTACT_TOPICS = [
  { id: "role", label: "Engineering role", value: "Engineering Role" },
  { id: "ai", label: "AI / ML project", value: "AI / Machine Learning Project" },
  { id: "cloud", label: "Cloud & security", value: "Cloud Architecture & Cybersecurity" },
  { id: "advisory", label: "Advisory", value: "Technical Advisory & Collaboration" },
] as const;

export type ContactTopicId = (typeof CONTACT_TOPICS)[number]["id"];

export interface ContactPayload {
  name: string;
  email: string;
  organization: string;
  topic: ContactTopicId;
  message: string;
  /** Honeypot: must stay empty. */
  website: string;
  /** Epoch ms when the form was opened; used to reject instant bot submits. */
  startedAt: number;
}

export type FieldErrors = Partial<Record<"name" | "email" | "organization" | "message" | "topic", string>>;

// Pragmatic RFC 5322 subset: local@domain.tld, no spaces, single @.
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[A-Za-z]{2,}$/;

// Strip ASCII control chars (except tab/newline in the message body).
const CONTROL_SINGLE_LINE = /[\u0000-\u001F\u007F]/g;
const CONTROL_MULTI_LINE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export function cleanLine(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(CONTROL_SINGLE_LINE, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

export function cleanBody(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(CONTROL_MULTI_LINE, "").replace(/\r\n?/g, "\n").trim().slice(0, max);
}

export function isTopic(value: unknown): value is ContactTopicId {
  return CONTACT_TOPICS.some((t) => t.id === value);
}

export function validateContact(input: {
  name: string;
  email: string;
  organization: string;
  message: string;
  topic: string;
}): FieldErrors {
  const errors: FieldErrors = {};
  if (!input.name) errors.name = "Please tell me your name.";
  else if (input.name.length > CONTACT_LIMITS.name) errors.name = "That name is a little long.";

  if (!input.email) errors.email = "An email is needed so I can reply.";
  else if (input.email.length > CONTACT_LIMITS.email || !EMAIL_RE.test(input.email))
    errors.email = "That email address doesn't look right.";

  if (input.organization.length > CONTACT_LIMITS.organization)
    errors.organization = "Please shorten this field.";

  if (!input.message) errors.message = "Add a short message.";
  else if (input.message.length < CONTACT_LIMITS.messageMin)
    errors.message = `A little more detail please (at least ${CONTACT_LIMITS.messageMin} characters).`;
  else if (input.message.length > CONTACT_LIMITS.message) errors.message = "Message is too long.";

  if (!isTopic(input.topic)) errors.topic = "Pick a topic.";
  return errors;
}
