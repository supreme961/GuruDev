const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const { test } = require("node:test");
const { createServer } = require("./server.js");

test("API serves project data and safely reads and saves notebook notes", async (t) => {
  const temporaryDirectory = await fs.mkdtemp(path.join(os.tmpdir(), "gurudev-api-"));
  const dataFile = path.join(temporaryDirectory, "notes.json");
  let releaseSourceMode = "valid";
  const fetchImpl = async (url, options) => {
    assert.equal(
      url,
      "https://api.github.com/repos/huggingface/transformers/releases?per_page=5"
    );
    if (releaseSourceMode === "offline") {
      throw new Error("Network unavailable.");
    }
    if (releaseSourceMode === "slow") {
      return new Promise((resolve, reject) => {
        options.signal.addEventListener("abort", () => reject(new Error("Request timed out.")), { once: true });
      });
    }
    return {
      ok: true,
      status: 200,
      json: async () => releaseSourceMode === "invalid"
        ? [{ id: 8, tag_name: "bad", published_at: "2026-01-01", html_url: "https://example.com" }]
        : [{
            id: 123,
            tag_name: "v-test",
            name: "Test release",
            published_at: "2026-01-02T03:04:05Z",
            html_url: "https://github.com/huggingface/transformers/releases/tag/v-test",
            body: "## Fixes\n\nAdded [safe parser](https://example.com).\n<img alt=\"hidden\" src=\"https://example.com/image.png\">",
            prerelease: false
          }]
    };
  };
  const server = createServer({
    dataFile,
    updatesFile: path.join(temporaryDirectory, "updates.json"),
    fetchImpl,
    timeoutMs: 20
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;

  t.after(async () => {
    await new Promise((resolve, reject) => {
      server.close((error) => error ? reject(error) : resolve());
    });
    await fs.rm(temporaryDirectory, { recursive: true, force: true });
  });

  await t.test("health, static frontend, and data endpoints respond", async () => {
    const health = await fetch(`${baseUrl}/api/health`);
    assert.equal(health.status, 200);
    assert.deepEqual(await health.json(), { status: "ok" });

    const page = await fetch(baseUrl);
    assert.equal(page.status, 200);
    assert.match(await page.text(), /Gurudev Learning Companion/);

    const radar = await fetch(`${baseUrl}/api/radar`);
    assert.ok((await radar.json()).length > 0);
    const jargon = await fetch(`${baseUrl}/api/jargon`);
    assert.ok((await jargon.json()).length > 0);
  });

  await t.test("missing notes file reads as an empty list and saves persist", async () => {
    const emptyNotes = await fetch(`${baseUrl}/api/notes`);
    assert.equal(emptyNotes.status, 200);
    assert.deepEqual(await emptyNotes.json(), []);

    const notes = [{
      id: "note-test",
      type: "Takeaway",
      title: "Test persistence",
      body: "This note should survive a second read.",
      topic: "Backend",
      createdAt: new Date().toISOString()
    }];
    const saved = await fetch(`${baseUrl}/api/notes`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(notes)
    });
    assert.equal(saved.status, 200);
    assert.deepEqual(await saved.json(), { saved: 1 });
    assert.deepEqual(await (await fetch(`${baseUrl}/api/notes`)).json(), notes);
  });

  await t.test("invalid input is rejected without changing saved notes", async () => {
    const invalid = await fetch(`${baseUrl}/api/notes`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify([{ type: "Unknown", title: "", body: 3 }])
    });
    assert.equal(invalid.status, 400);
    assert.match((await invalid.json()).error, /valid notes/);

    const malformed = await fetch(`${baseUrl}/api/notes`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: "{"
    });
    assert.equal(malformed.status, 400);
    assert.deepEqual(
      await (await fetch(`${baseUrl}/api/notes`)).json(),
      [{
        id: "note-test",
        type: "Takeaway",
        title: "Test persistence",
        body: "This note should survive a second read.",
        topic: "Backend",
        createdAt: (await fs.readFile(dataFile, "utf8")).match(/"createdAt": "([^"]+)"/)[1]
      }]
    );
  });

  await t.test("corrupt notes file is reported and left untouched", async () => {
    await fs.writeFile(dataFile, "{", "utf8");
    const response = await fetch(`${baseUrl}/api/notes`);
    assert.equal(response.status, 500);
    assert.match((await response.json()).error, /notes JSON file is invalid/);
    assert.equal(await fs.readFile(dataFile, "utf8"), "{");
  });

  await t.test("release refresh validates, caches, and falls back without losing good data", async () => {
    const initial = await fetch(`${baseUrl}/api/updates`);
    const initialPayload = await initial.json();
    assert.equal(initialPayload.status, "fallback");
    assert.ok(initialPayload.items.length > 0);

    const refreshed = await fetch(`${baseUrl}/api/updates/refresh`, { method: "POST" });
    const refreshedPayload = await refreshed.json();
    assert.equal(refreshedPayload.status, "synced");
    assert.equal(refreshedPayload.items.length, 1);
    assert.equal(refreshedPayload.items[0].sourceName, "Hugging Face Transformers releases");
    assert.match(refreshedPayload.items[0].explanation, /Added safe parser/);
    assert.doesNotMatch(refreshedPayload.items[0].explanation, /<img|https:\/\/example\.com/);

    const cached = await fetch(`${baseUrl}/api/updates`);
    const cachedPayload = await cached.json();
    assert.equal(cachedPayload.status, "cached");
    assert.deepEqual(cachedPayload.items, refreshedPayload.items);

    releaseSourceMode = "invalid";
    const invalid = await fetch(`${baseUrl}/api/updates/refresh`, { method: "POST" });
    const invalidPayload = await invalid.json();
    assert.equal(invalidPayload.status, "offline");
    assert.deepEqual(invalidPayload.items, refreshedPayload.items);

    releaseSourceMode = "offline";
    const offline = await fetch(`${baseUrl}/api/updates/refresh`, { method: "POST" });
    const offlinePayload = await offline.json();
    assert.equal(offlinePayload.status, "offline");
    assert.match(offlinePayload.message, /Network unavailable/);
    assert.deepEqual(offlinePayload.items, refreshedPayload.items);

    releaseSourceMode = "slow";
    const timedOut = await fetch(`${baseUrl}/api/updates/refresh`, { method: "POST" });
    const timedOutPayload = await timedOut.json();
    assert.equal(timedOutPayload.status, "offline");
    assert.match(timedOutPayload.message, /timed out/);
    assert.deepEqual(timedOutPayload.items, refreshedPayload.items);
  });
});
