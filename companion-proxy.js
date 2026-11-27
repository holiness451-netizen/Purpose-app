// Small proxy that keeps the Anthropic API key off the phone.
// Run:  ANTHROPIC_API_KEY=sk-... node server/companion-proxy.js
// Then build the app with VITE_COMPANION_URL=https://your-host/companion
import http from "node:http";

const PORT = Number(process.env.PORT || 8787);
const API_KEY = process.env.ANTHROPIC_API_KEY;
const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-4-6";
const ORIGINS = (process.env.ALLOWED_ORIGINS || "https://localhost,http://localhost,http://localhost:5173")
  .split(",").map((s) => s.trim()).filter(Boolean);
const MAX_BODY = 100 * 1024;
const LIMIT_PER_HOUR = Number(process.env.LIMIT_PER_HOUR || 60);

if (!API_KEY) {
  console.error("Set ANTHROPIC_API_KEY before starting the proxy.");
  process.exit(1);
}

const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 3600000);
  list.push(now);
  hits.set(ip, list);
  return list.length > LIMIT_PER_HOUR;
}

function cors(req, res) {
  const origin = req.headers.origin;
  if (origin && (ORIGINS.includes("*") || ORIGINS.includes(origin))) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

function send(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (c) => {
      size += c.length;
      if (size > MAX_BODY) { reject(new Error("too large")); req.destroy(); return; }
      chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  cors(req, res);
  if (req.method === "OPTIONS") { res.writeHead(204); res.end(); return; }
  if (req.method !== "POST" || req.url !== "/companion") { send(res, 404, { error: "not found" }); return; }
  const ip = req.socket.remoteAddress || "unknown";
  if (limited(ip)) { send(res, 429, { error: "too many requests" }); return; }
  try {
    const input = JSON.parse(await readBody(req));
    const system = typeof input.system === "string" ? input.system.slice(0, 8000) : "";
    const messages = (Array.isArray(input.messages) ? input.messages : [])
      .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .slice(-20)
      .map((m) => ({ role: m.role, content: m.content.slice(0, 4000) }));
    if (!messages.length || messages[0].role !== "user") { send(res, 400, { error: "invalid messages" }); return; }
    const upstream = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": API_KEY, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: MODEL, max_tokens: 1000, system, messages }),
    });
    const data = await upstream.json();
    if (!upstream.ok) { send(res, 502, { error: "upstream error" }); return; }
    const text = (data.content || []).map((b) => (b.type === "text" ? b.text : "")).join("").trim();
    send(res, 200, { text });
  } catch (e) {
    send(res, 400, { error: "bad request" });
  }
});

server.listen(PORT, () => console.log(`Companion proxy listening on port ${PORT}`));
