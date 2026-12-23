import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateBuckets = new Map();

export function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function checkRateLimit(clientIp = "unknown") {
  const now = Date.now();
  const entry = rateBuckets.get(clientIp) || { count: 0, resetAt: now + RATE_LIMIT_WINDOW_MS };

  if (now > entry.resetAt) {
    entry.count = 0;
    entry.resetAt = now + RATE_LIMIT_WINDOW_MS;
  }

  entry.count += 1;
  rateBuckets.set(clientIp, entry);

  // Prune expired buckets if map grows large
  if (rateBuckets.size > 500) {
    for (const [key, val] of rateBuckets.entries()) {
      if (now > val.resetAt) rateBuckets.delete(key);
    }
  }

  return {
    allowed: entry.count <= RATE_LIMIT_MAX,
    retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
  };
}

export function validateContactPayload(body) {
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const subject = typeof body?.subject === "string" ? body.subject.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  const website = typeof body?.website === "string" ? body.website.trim() : "";

  const errors = {};

  if (!name || name.length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  } else if (name.length > 100) {
    errors.name = "Name must be 100 characters or fewer.";
  }

  if (!email || !EMAIL_REGEX.test(email) || email.length > 180) {
    errors.email = "Please enter a valid email address.";
  }

  if (subject.length > 160) {
    errors.subject = "Subject must be 160 characters or fewer.";
  }

  if (!message || message.length < 10) {
    errors.message = "Please write a message of at least 10 characters.";
  } else if (message.length > 2000) {
    errors.message = "Message must be 2000 characters or fewer.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data: {
      name,
      email,
      subject: subject || "Portfolio Contact Inquiry",
      message,
      website,
    },
  };
}

export function detectEmailProvider(env = process.env) {
  if (env.RESEND_API_KEY) return "resend";
  if (env.WEB3FORMS_ACCESS_KEY) return "web3forms";
  const isServerless = Boolean(env.VERCEL || env.NETLIFY || env.AWS_LAMBDA_FUNCTION_NAME);
  return isServerless ? "unconfigured" : "local-storage";
}

function buildEmailHtml({ name, email, subject, message, submittedAt }) {
  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #f8fafc; padding: 24px; border-radius: 12px; color: #0f172a;">
      <div style="background: linear-gradient(135deg, #1d4ed8, #7c3aed); padding: 18px 24px; border-radius: 10px; color: #ffffff; margin-bottom: 20px;">
        <h2 style="margin: 0; font-size: 20px;">New Portfolio Message</h2>
        <p style="margin: 4px 0 0; opacity: 0.9; font-size: 13px;">${escapeHtml(submittedAt)}</p>
      </div>
      <div style="background: #ffffff; padding: 20px 24px; border-radius: 10px; border: 1px solid #e2e8f0;">
        <p style="margin: 0 0 10px;"><strong>From:</strong> ${escapeHtml(name)} (&lt;${escapeHtml(email)}&gt;)</p>
        <p style="margin: 0 0 16px;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
        <p style="margin: 0; white-space: pre-wrap; line-height: 1.65;">${escapeHtml(message)}</p>
      </div>
    </div>
  `.trim();
}

async function sendViaResend(record, env) {
  const from = env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";
  const to = env.CONTACT_TO_EMAIL || "Sugumaranjayabalan@gmail.com";

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: record.email,
      subject: `[Portfolio] ${record.subject}`,
      text: `Name: ${record.name}\nEmail: ${record.email}\nSubject: ${record.subject}\n\n${record.message}`,
      html: buildEmailHtml(record),
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    throw new Error(`Resend API error (${response.status}): ${errText || "Failed to send email"}`);
  }

  return response.json().catch(() => ({}));
}

async function sendViaWeb3Forms(record, env) {
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: env.WEB3FORMS_ACCESS_KEY,
      subject: `[Portfolio] ${record.subject}`,
      from_name: record.name,
      name: record.name,
      email: record.email,
      message: record.message,
      replyto: record.email,
    }),
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok || payload.success === false) {
    throw new Error(payload.message || `Web3Forms error (${response.status})`);
  }

  return payload;
}

async function saveLocally(record, storagePath) {
  const dir = path.dirname(storagePath);
  await fs.mkdir(dir, { recursive: true });

  let existing = [];
  try {
    const raw = await fs.readFile(storagePath, "utf8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) existing = parsed;
  } catch (err) {
    if (err.code !== "ENOENT") {
      existing = [];
    }
  }

  existing.unshift(record);
  await fs.writeFile(storagePath, JSON.stringify(existing.slice(0, 200), null, 2), "utf8");
}

export async function handleContactRequest(body, { clientIp = "unknown", env = process.env, storagePath } = {}) {
  const validation = validateContactPayload(body);

  // Silent success for spam bots filling the hidden honeypot field
  if (validation.data.website) {
    return {
      status: 200,
      payload: {
        ok: true,
        mode: "filtered",
        message: "Thank you! Your message has been received.",
      },
    };
  }

  if (!validation.valid) {
    return {
      status: 400,
      payload: {
        ok: false,
        error: "Please fix the highlighted fields and try again.",
        errors: validation.errors,
      },
    };
  }

  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    return {
      status: 429,
      payload: {
        ok: false,
        error: `Too many messages sent. Please wait ${rate.retryAfterSec}s before trying again.`,
      },
    };
  }

  const record = {
    id: crypto.randomUUID(),
    name: validation.data.name,
    email: validation.data.email,
    subject: validation.data.subject,
    message: validation.data.message,
    submittedAt: new Date().toISOString(),
  };

  const provider = detectEmailProvider(env);

  try {
    if (provider === "resend") {
      await sendViaResend(record, env);
      return {
        status: 200,
        payload: {
          ok: true,
          mode: "resend",
          id: record.id,
          message: "Message sent! Thanks for reaching out — I'll get back to you soon.",
        },
      };
    }

    if (provider === "web3forms") {
      // Web3Forms Free plan blocks server-side fetch (403); validate & rate-limit here,
      // then hand off the public access key to submit directly from the browser.
      return {
        status: 200,
        payload: {
          ok: true,
          mode: "web3forms-client",
          id: record.id,
          accessKey: env.WEB3FORMS_ACCESS_KEY,
        },
      };
    }

    if (provider === "local-storage") {
      const targetPath = storagePath || path.resolve(process.cwd(), "server", "messages.json");
      await saveLocally(record, targetPath);
      return {
        status: 200,
        payload: {
          ok: true,
          mode: "local",
          id: record.id,
          message:
            "Message saved locally (dev mode). Add RESEND_API_KEY or WEB3FORMS_ACCESS_KEY in .env to deliver live emails.",
        },
      };
    }

    return {
      status: 503,
      payload: {
        ok: false,
        error:
          "Email provider is not configured on this deployment. Add RESEND_API_KEY or WEB3FORMS_ACCESS_KEY in your environment variables.",
      },
    };
  } catch (err) {
    console.error("[contact-api] Delivery failed:", err.message);
    return {
      status: 502,
      payload: {
        ok: false,
        error: "Unable to deliver your message right now. Please try emailing directly.",
      },
    };
  }
}
