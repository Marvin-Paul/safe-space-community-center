#!/usr/bin/env node
/**
 * Tiny zero-dependency static server for the SSCC website.
 * Usage: npm run dev  (or: node server.js)
 * Port:  PORT env var, defaults to 5173.
 */
import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL(".", import.meta.url)).replace(/[\\/]+$/, "");
const START_PORT = Number(process.env.PORT) || 5173;
const HOST = process.env.HOST || "127.0.0.1";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".pdf": "application/pdf",
  ".webmanifest": "application/manifest+json",
};

function send(res, status, body, type = "text/plain; charset=utf-8") {
  res.writeHead(status, {
    "Content-Type": type,
    "Content-Length": Buffer.byteLength(body),
    "Cache-Control": "no-store",
  });
  res.end(body);
}

/** Resolve a URL path to a file inside ROOT, or null if unsafe/missing. */
async function resolveFile(url = "/") {
  let pathname;
  try {
    pathname = decodeURIComponent(url.split("?")[0].split("#")[0]);
  } catch {
    return null; // malformed percent-encoding
  }

  const relative = normalize(pathname).replace(/^[/\\]+/, "");
  const candidate = normalize(join(ROOT, relative));
  if (candidate !== ROOT && !candidate.startsWith(ROOT + sep)) return null;

  const attempts = [candidate];
  if (pathname.endsWith("/")) attempts.unshift(join(candidate, "index.html"));
  if (extname(candidate) === "") attempts.push(`${candidate}.html`);

  for (const file of attempts) {
    try {
      const info = await stat(file);
      if (info.isFile()) return file;
      if (info.isDirectory()) {
        const index = join(file, "index.html");
        if ((await stat(index)).isFile()) return index;
      }
    } catch {
      // try the next candidate
    }
  }
  return null;
}

const server = createServer(async (req, res) => {
  const started = Date.now();
  const method = req.method || "GET";

  res.on("finish", () => {
    const ms = Date.now() - started;
    console.log(`  ${method} ${req.url} ${res.statusCode} ${ms}ms`);
  });

  if (method !== "GET" && method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    send(res, 405, "Method Not Allowed");
    return;
  }

  const file = await resolveFile(req.url);
  if (!file) {
    send(
      res,
      404,
      `<!doctype html><meta charset="utf-8"><title>404</title>
<body style="font:16px/1.6 system-ui,sans-serif;padding:3rem;background:#F6F1E7;color:#0E3B32">
<h1 style="font-size:1.5rem">Page not found</h1>
<p><code>${req.url.replace(/[<>&]/g, "")}</code> does not exist.</p>
<p><a href="/" style="color:#B4552F">Back to the homepage</a></p>`,
      "text/html; charset=utf-8"
    );
    return;
  }

  const info = await stat(file);
  const ext = extname(file).toLowerCase();
  res.writeHead(200, {
    "Content-Type": MIME[ext] || "application/octet-stream",
    "Content-Length": info.size,
    "Cache-Control": ext === ".html" ? "no-store" : "no-cache",
  });

  if (method === "HEAD") {
    res.end();
    return;
  }
  createReadStream(file).pipe(res);
});

function listen(port, attemptsLeft = 10) {
  server.once("error", (err) => {
    if (err.code === "EADDRINUSE" && attemptsLeft > 0) {
      listen(port + 1, attemptsLeft - 1);
      return;
    }
    console.error(`\n  Could not start the server: ${err.message}\n`);
    process.exit(1);
  });

  server.listen(port, HOST);
}

server.on("listening", () => {
  const { port } = server.address();
  console.log("");
  console.log("  Safe Space Community Center — local preview");
  console.log(`  http://localhost:${port}`);
  console.log("  Press Ctrl+C to stop.");
  console.log("");
});

listen(START_PORT);
