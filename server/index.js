import http from "node:http";
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { detectEmailProvider, handleContactRequest } from "./contactHandler.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const MESSAGES_PATH = path.resolve(__dirname, "messages.json");
const MAX_BODY_BYTES = 32 * 1024;

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    if (!key || process.env[key] !== undefined) continue;
    let value = line.slice(eqIdx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    process.env[key] = value;
  }
}

loadEnvFile(path.resolve(ROOT_DIR, ".env.local"));
loadEnvFile(path.resolve(ROOT_DIR, ".env"));

const PORT = Number(process.env.PORT) || 5000;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || "*";

function setCorsHeaders(res) {
  res.setHeader("Access-Control-Allow-Origin", ALLOWED_ORIGIN);
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, x-admin-token");
}

function sendJson(res, status, data) {
  setCorsHeaders(res);
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];

    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(Object.assign(new Error("Payload too large."), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on("end", () => {
      try {
        const raw = Buffer.concat(chunks).toString("utf8");
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(Object.assign(new Error("Invalid JSON body."), { status: 400 }));
      }
    });

    req.on("error", reject);
  });
}

function getClientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim()) {
    return forwarded.split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);

  if (req.method === "OPTIONS") {
    setCorsHeaders(res);
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method === "GET" && url.pathname === "/api/health") {
    sendJson(res, 200, {
      ok: true,
      status: "running",
      emailProvider: detectEmailProvider(process.env),
      timestamp: new Date().toISOString(),
    });
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/contact") {
    try {
      const body = await readJsonBody(req);
      const result = await handleContactRequest(body, {
        clientIp: getClientIp(req),
        env: process.env,
        storagePath: MESSAGES_PATH,
      });
      sendJson(res, result.status, result.payload);
    } catch (err) {
      sendJson(res, err.status || 500, {
        ok: false,
        error: err.message || "Unexpected server error.",
      });
    }
    return;
  }

  if (req.method === "GET" && url.pathname === "/api/messages") {
    const adminToken = process.env.ADMIN_TOKEN;
    const provided = req.headers["x-admin-token"];
    if (!adminToken || provided !== adminToken) {
      sendJson(res, 401, { ok: false, error: "Unauthorized" });
      return;
    }

    try {
      const raw = await fsp.readFile(MESSAGES_PATH, "utf8");
      sendJson(res, 200, { ok: true, messages: JSON.parse(raw) });
    } catch (err) {
      if (err.code === "ENOENT") {
        sendJson(res, 200, { ok: true, messages: [] });
        return;
      }
      sendJson(res, 500, { ok: false, error: "Could not read messages." });
    }
    return;
  }

  sendJson(res, 404, { ok: false, error: "Endpoint not found." });
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(
    `[portfolio-api] Running on http://127.0.0.1:${PORT} (provider: ${detectEmailProvider(process.env)})`
  );
});
