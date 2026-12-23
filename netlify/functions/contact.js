import { handleContactRequest } from "../../server/contactHandler.js";

export async function handler(event) {
  const allowedOrigin = process.env.ALLOWED_ORIGIN || "*";
  const headers = {
    "Access-Control-Allow-Origin": allowedOrigin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json; charset=utf-8",
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers, body: "" };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ ok: false, error: "Method not allowed." }),
    };
  }

  let body = {};
  try {
    const raw = event.isBase64Encoded
      ? Buffer.from(event.body || "", "base64").toString("utf8")
      : event.body || "";
    body = raw ? JSON.parse(raw) : {};
  } catch {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ ok: false, error: "Invalid JSON body." }),
    };
  }

  const reqHeaders = event.headers || {};
  const forwarded = reqHeaders["x-forwarded-for"] || reqHeaders["X-Forwarded-For"] || "";
  const clientIp =
    (typeof forwarded === "string" && forwarded.split(",")[0].trim()) ||
    reqHeaders["x-nf-client-connection-ip"] ||
    "unknown";

  const result = await handleContactRequest(body, {
    clientIp,
    env: { ...process.env, NETLIFY: "true" },
  });

  return {
    statusCode: result.status,
    headers,
    body: JSON.stringify(result.payload),
  };
}
