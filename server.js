/**
 * Local dev server – serves the site and proxies chat to OpenAI.
 * Browsers cannot call OpenAI directly (CORS). Run: node server.js
 * Then open http://localhost:3000/chat.html
 */
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;
const ROOT = __dirname;

const MIME_TYPES = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

function getApiKey() {
  const configPath = path.join(ROOT, "js", "config.js");
  if (!fs.existsSync(configPath)) return null;

  const content = fs.readFileSync(configPath, "utf8");
  const match = content.match(/OPENAI_API_KEY\s*=\s*["']([^"']+)["']/);
  const key = match ? match[1].trim() : null;

  if (!key || key === "your-key-here") return null;
  return key;
}

function serveStatic(filePath, res) {
  const safePath = path.normalize(filePath);
  if (!safePath.startsWith(ROOT)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.readFile(safePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }

    const ext = path.extname(safePath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
    res.end(data);
  });
}

async function handleChat(req, res) {
  const apiKey = getApiKey();

  if (!apiKey) {
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Missing API key in js/config.js" }));
    return;
  }

  let body = "";
  for await (const chunk of req) {
    body += chunk;
  }

  let message;
  try {
    message = JSON.parse(body).message;
  } catch {
    res.writeHead(400, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Invalid request" }));
    return;
  }

  if (!message || !message.trim()) {
    res.writeHead(400, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Message is required" }));
    return;
  }

  try {
    const openaiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content:
              "You are a helpful assistant for Fram, a sustainable food delivery service in Norway that connects customers with local farms. Answer briefly and warmly about farms, produce, delivery, and sustainability. Partner farm example: Braastad Gaard in Roa, Norway.",
          },
          { role: "user", content: message.trim() },
        ],
        max_tokens: 400,
      }),
    });

    const data = await openaiRes.json();

    if (!openaiRes.ok) {
      res.writeHead(openaiRes.status, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          error: data.error?.message || "OpenAI request failed",
        })
      );
      return;
    }

    const reply = data.choices?.[0]?.message?.content?.trim();

    if (!reply) {
      res.writeHead(502, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "No reply from OpenAI" }));
      return;
    }

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ reply }));
  } catch {
    res.writeHead(502, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Could not reach OpenAI" }));
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  if (req.method === "POST" && url.pathname === "/api/chat") {
    await handleChat(req, res);
    return;
  }

  let filePath = path.join(ROOT, url.pathname === "/" ? "index.html" : url.pathname);

  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, "index.html");
  }

  serveStatic(filePath, res);
});

server.listen(PORT, () => {
  console.log(`Fram running at http://localhost:${PORT}`);
  console.log("Chat page: http://localhost:3000/chat.html");
  if (!getApiKey()) {
    console.warn("Warning: add your OpenAI key in js/config.js");
  }
});
