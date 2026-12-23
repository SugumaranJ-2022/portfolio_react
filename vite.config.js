// vite.config.js
import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { detectEmailProvider, handleContactRequest } from "./server/contactHandler.js";

const MAX_BODY_BYTES = 32 * 1024;

function loadEnvIntoProcess(rootDir) {
  for (const name of [".env.local", ".env"]) {
    const filePath = path.resolve(rootDir, name);
    if (!fs.existsSync(filePath)) continue;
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

function portfolioApiPlugin() {
  return {
    name: "portfolio-contact-api",
    configureServer(server) {
      loadEnvIntoProcess(process.cwd());
      const messagesPath = path.resolve(process.cwd(), "server", "messages.json");

      server.middlewares.use(async (req, res, next) => {
        const url = (req.url || "").split("?")[0];

        if (req.method === "GET" && url === "/api/health") {
          res.statusCode = 200;
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          res.end(
            JSON.stringify({
              ok: true,
              status: "running",
              emailProvider: detectEmailProvider(process.env),
              timestamp: new Date().toISOString(),
            })
          );
          return;
        }

        if (req.method === "POST" && url === "/api/contact") {
          try {
            const body = await readJsonBody(req);
            const forwarded = req.headers["x-forwarded-for"];
            const clientIp =
              typeof forwarded === "string" && forwarded.trim()
                ? forwarded.split(",")[0].trim()
                : req.socket?.remoteAddress || "unknown";

            const result = await handleContactRequest(body, {
              clientIp,
              env: process.env,
              storagePath: messagesPath,
            });

            res.statusCode = result.status;
            res.setHeader("Content-Type", "application/json; charset=utf-8");
            res.end(JSON.stringify(result.payload));
          } catch (err) {
            res.statusCode = err.status || 500;
            res.setHeader("Content-Type", "application/json; charset=utf-8");
            res.end(
              JSON.stringify({
                ok: false,
                error: err.message || "Unexpected server error.",
              })
            );
          }
          return;
        }

        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), portfolioApiPlugin()],
  server: {
    port: 3000,
  },
});
