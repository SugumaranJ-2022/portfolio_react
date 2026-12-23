import { handleContactRequest } from "../server/contactHandler.js";

export default async function handler(req, res) {
  const allowedOrigin = process.env.ALLOWED_ORIGIN || "*";
  res.setHeader("Access-Control-Allow-Origin", allowedOrigin);
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed." });
  }

  const forwarded = req.headers["x-forwarded-for"];
  const clientIp =
    typeof forwarded === "string" && forwarded.trim()
      ? forwarded.split(",")[0].trim()
      : req.socket?.remoteAddress || "unknown";

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body;
  const result = await handleContactRequest(body, { clientIp, env: process.env });

  return res.status(result.status).json(result.payload);
}
