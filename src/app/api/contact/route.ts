import { NextResponse } from "next/server";
import { site } from "@/content/site";
import {
  CONTACT_LIMITS,
  CONTACT_TOPICS,
  cleanBody,
  cleanLine,
  isTopic,
  validateContact,
} from "@/lib/contact";
import { rateLimit } from "@/lib/rate-limit";

const MAX_BODY_BYTES = 8 * 1024;
const MIN_FILL_MS = 2500; // Humans need more than 2.5s to fill the form.
const MAX_FILL_MS = 1000 * 60 * 60 * 6;
const UPSTREAM_TIMEOUT_MS = 8000;

// Recipient comes from the environment in production; the public address is the fallback.
const INBOX = process.env.CONTACT_INBOX || site.email;

const NO_STORE = { "Cache-Control": "no-store" } as const;

function json(body: unknown, status = 200, extra: Record<string, string> = {}) {
  return NextResponse.json(body, { status, headers: { ...NO_STORE, ...extra } });
}

function clientIp(request: Request) {
  const fwd = request.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] || request.headers.get("x-real-ip") || "unknown").trim();
}

function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  // Non-browser clients may omit Origin; the other checks still apply to them.
  if (!origin) return true;
  try {
    const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return json({ error: "Cross-origin requests are not allowed." }, 403);
  }

  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return json({ error: "Unsupported content type." }, 415);
  }

  const limit = rateLimit(`contact:${clientIp(request)}`, 5, 10 * 60 * 1000);
  if (!limit.ok) {
    return json(
      { error: "Too many messages from this connection. Please try again later or email directly." },
      429,
      { "Retry-After": String(limit.retryAfter) }
    );
  }

  // Read with a hard size cap instead of trusting Content-Length.
  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return json({ error: "Could not read request." }, 400);
  }
  if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) {
    return json({ error: "Request is too large." }, 413);
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return json({ error: "Malformed request." }, 400);
  }

  // Bot traps: filled honeypot or implausible timing. Respond as success so bots learn nothing.
  const startedAt = typeof body.startedAt === "number" ? body.startedAt : 0;
  const elapsed = Date.now() - startedAt;
  if ((typeof body.website === "string" && body.website.length > 0) || elapsed < MIN_FILL_MS || elapsed > MAX_FILL_MS) {
    return json({ success: true });
  }

  const input = {
    name: cleanLine(body.name, CONTACT_LIMITS.name + 1),
    email: cleanLine(body.email, CONTACT_LIMITS.email + 1).toLowerCase(),
    organization: cleanLine(body.organization, CONTACT_LIMITS.organization + 1),
    message: cleanBody(body.message, CONTACT_LIMITS.message + 1),
    topic: typeof body.topic === "string" ? body.topic : "",
  };

  const errors = validateContact(input);
  if (Object.keys(errors).length > 0 || !isTopic(input.topic)) {
    return json({ error: "Please check the highlighted fields.", fields: errors }, 422);
  }

  const topic = CONTACT_TOPICS.find((t) => t.id === input.topic)!;
  const payload = {
    name: input.name,
    email: input.email,
    organization: input.organization || "Not specified",
    topic: topic.value,
    message: input.message,
    _replyto: input.email,
    _subject: `[Portfolio] ${topic.value} from ${input.name}`.slice(0, 160),
    _template: "table",
    _captcha: "false",
  };

  try {
    const upstream = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(INBOX)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        // FormSubmit binds activation to the referring origin; kept as originally configured.
        Origin: "https://formsubmit.co",
        Referer: "https://formsubmit.co/",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      cache: "no-store",
    });

    const data = (await upstream.json().catch(() => null)) as { success?: string | boolean; message?: string } | null;
    const delivered = upstream.ok && data && String(data.success) !== "false";

    if (delivered) return json({ success: true });

    if (data?.message && /activat/i.test(data.message)) {
      // First submission triggers FormSubmit's one-time inbox activation.
      return json({ success: true, pendingActivation: true });
    }

    console.error("[contact] upstream rejected", upstream.status);
    return json({ error: "The mail relay didn't accept the message. Please email directly." }, 502);
  } catch (err) {
    const timedOut = err instanceof Error && err.name === "TimeoutError";
    console.error("[contact] upstream failure", timedOut ? "timeout" : "network");
    return json(
      { error: timedOut ? "The mail relay timed out. Please try again or email directly." : "Unable to send right now. Please email directly." },
      timedOut ? 504 : 502
    );
  }
}

export function GET() {
  return json({ error: "Method not allowed." }, 405, { Allow: "POST" });
}
