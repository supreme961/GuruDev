const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");
const aiTools = require("../Frontend/data.js");
const decoderEntries = require("../Frontend/decoder-data.js");
const { createUpdatesService } = require("./updates.js");

const frontendDirectory = path.resolve(__dirname, "..", "Frontend");
const defaultDataFile = path.join(__dirname, "data", "notes.json");
const maximumRequestBytes = 1024 * 1024;
const noteTypes = new Set(["Question", "Analogy", "Takeaway"]);
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8"
};

class HttpError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

function isValidNote(note) {
  return note !== null &&
    typeof note === "object" &&
    !Array.isArray(note) &&
    typeof note.id === "string" &&
    note.id.length > 0 &&
    note.id.length <= 100 &&
    noteTypes.has(note.type) &&
    typeof note.title === "string" &&
    note.title.trim().length > 0 &&
    note.title.length <= 80 &&
    typeof note.body === "string" &&
    note.body.trim().length > 0 &&
    note.body.length <= 1200 &&
    typeof note.topic === "string" &&
    note.topic.length <= 80 &&
    typeof note.createdAt === "string" &&
    !Number.isNaN(Date.parse(note.createdAt));
}

function validateNotes(notes) {
  if (!Array.isArray(notes) || notes.length > 500 || !notes.every(isValidNote)) {
    throw new HttpError(400, "Expected an array of up to 500 valid notes.");
  }
  const ids = notes.map((note) => note.id);
  if (new Set(ids).size !== ids.length) {
    throw new HttpError(400, "Note IDs must be unique.");
  }
}

async function readJsonBody(request) {
  const chunks = [];
  let totalBytes = 0;
  for await (const chunk of request) {
    totalBytes += chunk.length;
    if (totalBytes > maximumRequestBytes) {
      throw new HttpError(413, "Request body is too large.");
    }
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw new HttpError(400, "Request body must contain valid JSON.");
  }
}

function sendJson(response, statusCode, value) {
  response.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(value));
}

async function readNotes(dataFile) {
  let contents;
  try {
    contents = await fs.readFile(dataFile, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }
    throw error;
  }

  let notes;
  try {
    notes = JSON.parse(contents);
  } catch {
    throw new Error("The notes JSON file is invalid. Fix or remove it before saving notes.");
  }
  try {
    validateNotes(notes);
  } catch {
    throw new Error("The notes JSON file contains invalid notes. Fix or remove it before saving notes.");
  }
  return notes;
}

async function writeNotes(dataFile, notes) {
  await fs.mkdir(path.dirname(dataFile), { recursive: true });
  const temporaryFile = `${dataFile}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(temporaryFile, `${JSON.stringify(notes, null, 2)}\n`, "utf8");
  await fs.rename(temporaryFile, dataFile);
}

async function serveFrontend(pathname, method, response) {
  const relativePath = pathname === "/" ? "index.html" : decodeURIComponent(pathname.slice(1));
  const filePath = path.resolve(frontendDirectory, relativePath);
  if (!filePath.startsWith(`${frontendDirectory}${path.sep}`)) {
    throw new HttpError(403, "That file is not available.");
  }

  let contents;
  try {
    contents = await fs.readFile(filePath);
  } catch (error) {
    if (error.code === "ENOENT" || error.code === "EISDIR") {
      throw new HttpError(404, "Page not found.");
    }
    throw error;
  }

  const contentType = contentTypes[path.extname(filePath)] || "application/octet-stream";
  response.writeHead(200, { "Content-Type": contentType });
  response.end(method === "HEAD" ? undefined : contents);
}

function createServer(options = {}) {
  const dataFile = options.dataFile || defaultDataFile;
  const updatesService = createUpdatesService(options);

  return http.createServer(async (request, response) => {
    try {
      const url = new URL(request.url, "http://127.0.0.1");
      if (url.pathname.startsWith("/api/")) {
        if (request.method === "GET" && url.pathname === "/api/health") {
          sendJson(response, 200, { status: "ok" });
          return;
        }
        if (request.method === "GET" && url.pathname === "/api/radar") {
          sendJson(response, 200, aiTools);
          return;
        }
        if (request.method === "GET" && url.pathname === "/api/jargon") {
          sendJson(response, 200, decoderEntries);
          return;
        }
        if (request.method === "GET" && url.pathname === "/api/updates") {
          sendJson(response, 200, await updatesService.getUpdates());
          return;
        }
        if (request.method === "POST" && url.pathname === "/api/updates/refresh") {
          sendJson(response, 200, await updatesService.refreshUpdates());
          return;
        }
        if (url.pathname === "/api/notes" && request.method === "GET") {
          sendJson(response, 200, await readNotes(dataFile));
          return;
        }
        if (url.pathname === "/api/notes" && request.method === "PUT") {
          const notes = await readJsonBody(request);
          validateNotes(notes);
          await writeNotes(dataFile, notes);
          sendJson(response, 200, { saved: notes.length });
          return;
        }
        if (url.pathname === "/api/notes") {
          response.setHeader("Allow", "GET, PUT");
        }
        throw new HttpError(404, "API route not found.");
      }

      if (request.method !== "GET" && request.method !== "HEAD") {
        response.setHeader("Allow", "GET, HEAD");
        throw new HttpError(405, "Only GET and HEAD are supported for frontend files.");
      }
      await serveFrontend(url.pathname, request.method, response);
    } catch (error) {
      if (error instanceof URIError) {
        sendJson(response, 400, { error: "The requested path is not valid." });
        return;
      }
      if (error instanceof HttpError) {
        sendJson(response, error.statusCode, { error: error.message });
        return;
      }
      console.error("Gurudev request failed:", error);
      sendJson(response, 500, { error: error.message || "An unexpected server error occurred." });
    }
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  const server = createServer();
  server.listen(port, "127.0.0.1", () => {
    console.log(`Gurudev is running at http://127.0.0.1:${port}`);
    console.log(`Notebook data will be stored in ${defaultDataFile}`);
  });
}

module.exports = { createServer };
