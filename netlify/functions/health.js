import { detectEmailProvider } from "../../server/contactHandler.js";

export async function handler(event) {
  const headers = {
    "Access-Control-Allow-Origin": process.env.ALLOWED_ORIGIN || "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json; charset=utf-8",
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers, body: "" };
  }

  return {
    statusCode: 200,
    headers,
    body: JSON.stringify({
      ok: true,
      status: "running",
      platform: "netlify",
      emailProvider: detectEmailProvider({ ...process.env, NETLIFY: "true" }),
      timestamp: new Date().toISOString(),
    }),
  };
}
