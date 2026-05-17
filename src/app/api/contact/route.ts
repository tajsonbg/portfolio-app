import { NextResponse } from "next/server";
import { Resend } from "resend";

import { contactRequestSchema } from "@/lib/contact";

export const runtime = "nodejs";

const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const IP_MAX_REQUESTS_PER_WINDOW = 5;
const EMAIL_MAX_REQUESTS_PER_WINDOW = 3;
const MIN_SECONDS_BETWEEN_IP_SUBMISSIONS = 30;

type RateLimitEntry = {
  count: number;
  resetAt: number;
  lastRequestAt: number;
};

type RateLimitStore = Map<string, RateLimitEntry>;

const globalForRateLimit = globalThis as typeof globalThis & {
  contactRateLimitStore?: RateLimitStore;
};

const rateLimitStore = globalForRateLimit.contactRateLimitStore ?? new Map<string, RateLimitEntry>();
globalForRateLimit.contactRateLimitStore = rateLimitStore;

const formatTimestamp = () =>
  new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Europe/Belgrade"
  }).format(new Date());

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const getClientIp = (request: Request) => {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");

  return forwardedFor?.split(",")[0]?.trim() || realIp || "unknown";
};

const clearExpiredRateLimitEntries = (now: number) => {
  for (const [key, entry] of rateLimitStore.entries()) {
    if (entry.resetAt <= now) {
      rateLimitStore.delete(key);
    }
  }
};

const checkRateLimit = ({
  key,
  maxRequests,
  now,
  minSecondsBetweenRequests = 0
}: {
  key: string;
  maxRequests: number;
  now: number;
  minSecondsBetweenRequests?: number;
}) => {
  const existingEntry = rateLimitStore.get(key);

  if (!existingEntry || existingEntry.resetAt <= now) {
    rateLimitStore.set(key, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
      lastRequestAt: now
    });

    return { allowed: true, retryAfterSeconds: 0 };
  }

  const secondsSinceLastRequest = Math.floor((now - existingEntry.lastRequestAt) / 1000);

  if (secondsSinceLastRequest < minSecondsBetweenRequests) {
    return {
      allowed: false,
      retryAfterSeconds: minSecondsBetweenRequests - secondsSinceLastRequest
    };
  }

  if (existingEntry.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((existingEntry.resetAt - now) / 1000)
    };
  }

  rateLimitStore.set(key, {
    ...existingEntry,
    count: existingEntry.count + 1,
    lastRequestAt: now
  });

  return { allowed: true, retryAfterSeconds: 0 };
};

const rateLimitResponse = (retryAfterSeconds: number) =>
  NextResponse.json(
    { error: "Too many contact form submissions. Please try again later." },
    {
      status: 429,
      headers: {
        "Retry-After": String(Math.max(retryAfterSeconds, 1))
      }
    }
  );

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactRequestSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid contact form data." }, { status: 400 });
  }

  const { name, email, message, website } = parsed.data;

  // Hidden honeypot field. Real users never fill it; simple bots often do.
  if (website) {
    return NextResponse.json({ ok: true });
  }

  const now = Date.now();
  const clientIp = getClientIp(request);
  const normalizedEmail = email.toLowerCase();
  clearExpiredRateLimitEntries(now);

  const ipLimit = checkRateLimit({
    key: `ip:${clientIp}`,
    maxRequests: IP_MAX_REQUESTS_PER_WINDOW,
    now,
    minSecondsBetweenRequests: MIN_SECONDS_BETWEEN_IP_SUBMISSIONS
  });

  if (!ipLimit.allowed) {
    return rateLimitResponse(ipLimit.retryAfterSeconds);
  }

  const emailLimit = checkRateLimit({
    key: `email:${normalizedEmail}`,
    maxRequests: EMAIL_MAX_REQUESTS_PER_WINDOW,
    now
  });

  if (!emailLimit.allowed) {
    return rateLimitResponse(emailLimit.retryAfterSeconds);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL ?? "atanasije.rankovic@gmail.com";
  const fromEmail = process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev";

  if (!apiKey) {
    console.error("Missing RESEND_API_KEY environment variable.");
    return NextResponse.json({ error: "Email service is not configured." }, { status: 500 });
  }

  const resend = new Resend(apiKey);
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");
  const safeReplyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(
    `Re: Portfolio inquiry from ${name}`
  )}`;
  const timestamp = formatTimestamp();

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `New portfolio inquiry from ${name}`,
      text: [
        "New portfolio inquiry",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Sent: ${timestamp}`,
        "",
        "Message:",
        message,
        "",
        "Reply directly to this email to contact the sender."
      ].join("\n"),
      html: `
        <div style="margin:0; padding:32px; background:#f4f7fb; font-family:Arial, Helvetica, sans-serif; color:#111827;">
          <div style="max-width:640px; margin:0 auto; background:#ffffff; border:1px solid #e5e7eb; border-radius:12px; overflow:hidden;">
            <div style="padding:24px 28px; background:#111827; color:#ffffff;">
              <p style="margin:0 0 8px; color:#a5b4fc; font-size:13px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase;">
                Portfolio inquiry
              </p>
              <h1 style="margin:0; font-size:24px; line-height:1.3;">New message from ${safeName}</h1>
            </div>

            <div style="padding:28px;">
              <table role="presentation" style="width:100%; border-collapse:collapse; margin-bottom:24px;">
                <tr>
                  <td style="padding:0 0 10px; color:#6b7280; font-size:13px; width:88px;">Name</td>
                  <td style="padding:0 0 10px; color:#111827; font-size:14px; font-weight:700;">${safeName}</td>
                </tr>
                <tr>
                  <td style="padding:0 0 10px; color:#6b7280; font-size:13px;">Email</td>
                  <td style="padding:0 0 10px; color:#111827; font-size:14px;">
                    <a href="mailto:${safeEmail}" style="color:#4f46e5; text-decoration:none;">${safeEmail}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:0; color:#6b7280; font-size:13px;">Sent</td>
                  <td style="padding:0; color:#111827; font-size:14px;">${timestamp}</td>
                </tr>
              </table>

              <div style="padding:18px 20px; background:#f9fafb; border:1px solid #e5e7eb; border-radius:10px;">
                <p style="margin:0 0 10px; color:#374151; font-size:13px; font-weight:700;">Message</p>
                <p style="margin:0; color:#111827; font-size:15px; line-height:1.7;">${safeMessage}</p>
              </div>

              <div style="margin-top:24px;">
                <a href="${safeReplyHref}" style="display:inline-block; padding:12px 16px; background:#4f46e5; color:#ffffff; border-radius:8px; font-size:14px; font-weight:700; text-decoration:none;">
                  Reply to ${safeName}
                </a>
              </div>
            </div>

            <div style="padding:16px 28px; background:#f9fafb; border-top:1px solid #e5e7eb;">
              <p style="margin:0; color:#6b7280; font-size:12px;">
                Sent from the Atanasije Rankovic portfolio contact form.
              </p>
            </div>
          </div>
        </div>
      `
    });

    if (error) {
      console.error("Resend email error:", error);
      return NextResponse.json({ error: "Email could not be sent." }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact email failed:", error);
    return NextResponse.json({ error: "Email could not be sent." }, { status: 502 });
  }
}
