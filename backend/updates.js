const fs = require("node:fs/promises");
const path = require("node:path");
const fallbackUpdates = require("../Frontend/decoder-data.js")
  .filter((entry) => entry.type === "update");

const releaseUrl = "https://api.github.com/repos/huggingface/transformers/releases?per_page=5";
const releaseUrlPrefix = "https://github.com/huggingface/transformers/releases/";
const maximumReleases = 5;

function isValidUpdate(item) {
  if (item === null || typeof item !== "object" || Array.isArray(item)) {
    return false;
  }
  let sourceUrl;
  try {
    sourceUrl = new URL(item.sourceUrl);
  } catch {
    return false;
  }

  return typeof item.id === "string" &&
    /^[a-zA-Z0-9._-]{1,120}$/.test(item.id) &&
    item.type === "update" &&
    typeof item.title === "string" &&
    item.title.length > 0 &&
    item.title.length <= 240 &&
    item.category === "Ecosystem update" &&
    typeof item.publishedAt === "string" &&
    !Number.isNaN(Date.parse(item.publishedAt)) &&
    typeof item.explanation === "string" &&
    item.explanation.length <= 1400 &&
    typeof item.analogy === "string" &&
    item.analogy.length <= 500 &&
    typeof item.inspectorTakeaway === "string" &&
    item.inspectorTakeaway.length <= 500 &&
    typeof item.sourceName === "string" &&
    item.sourceName.length > 0 &&
    sourceUrl.protocol === "https:" &&
    sourceUrl.hostname === "github.com" &&
    sourceUrl.href.startsWith(releaseUrlPrefix) &&
    Array.isArray(item.searchTerms) &&
    item.searchTerms.every((term) => typeof term === "string" && term.length <= 100);
}

function normalizeRelease(release) {
  if (release === null || typeof release !== "object" || Array.isArray(release)) {
    throw new Error("The releases API returned an invalid release entry.");
  }

  const releaseId = String(release.id ?? "");
  const tagName = release.tag_name;
  const title = typeof release.name === "string" && release.name.trim()
    ? release.name.trim()
    : tagName;
  const publishedAt = release.published_at;
  const releaseLink = release.html_url;
  const body = release.body === null ? "" : release.body;

  if (!/^\d+$/.test(releaseId) ||
      typeof tagName !== "string" || !tagName.trim() || tagName.length > 120 ||
      typeof title !== "string" || title.length > 200 ||
      typeof publishedAt !== "string" || Number.isNaN(Date.parse(publishedAt)) ||
      typeof releaseLink !== "string" || !releaseLink.startsWith(releaseUrlPrefix) ||
      typeof body !== "string" || body.length > 50000) {
    throw new Error("The releases API returned data that did not pass validation.");
  }

  const plainNotes = body
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/<\/?[^>]+>/g, " ")
    .replace(/^\s{0,3}#{1,6}\s+/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*\d+\.\s+/gm, "")
    .replace(/[`*_~]/g, "")
    .replace(/&(?:amp|lt|gt|quot|#39);/g, (entity) => ({
      "&amp;": "&",
      "&lt;": "<",
      "&gt;": ">",
      "&quot;": "\"",
      "&#39;": "'"
    })[entity])
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .join(" · ");
  const preview = plainNotes.slice(0, 1100);
  const displayTitle = `Transformers ${title}`;
  const normalized = {
    id: `huggingface-transformers-${releaseId}`,
    type: "update",
    title: displayTitle,
    category: "Ecosystem update",
    publishedAt: new Date(publishedAt).toISOString().slice(0, 10),
    explanation: preview
      ? `Official release notes (excerpt): ${preview}${plainNotes.length > 1100 ? "..." : ""}`
      : `${displayTitle} is an official release of the Hugging Face Transformers project.`,
    analogy: "Think of a software release like a new edition of a workshop manual: it records changes, but you still need to check which changes matter for your own work.",
    inspectorTakeaway: "Release notes are the project's own description, not an independent quality or safety evaluation. Check the linked notes before relying on a change.",
    sourceName: "Hugging Face Transformers releases",
    sourceUrl: releaseLink,
    searchTerms: ["Hugging Face", "Transformers", tagName]
  };
  if (!isValidUpdate(normalized)) {
    throw new Error("A normalized release did not pass validation.");
  }
  return normalized;
}

function validateReleaseList(payload) {
  if (!Array.isArray(payload) || payload.length > maximumReleases) {
    throw new Error(`The releases API must return an array of at most ${maximumReleases} items.`);
  }
  return payload.filter((release) => !release.prerelease).map(normalizeRelease);
}

function validateCache(cache) {
  return cache !== null &&
    typeof cache === "object" &&
    !Array.isArray(cache) &&
    typeof cache.syncedAt === "string" &&
    !Number.isNaN(Date.parse(cache.syncedAt)) &&
    Array.isArray(cache.items) &&
    cache.items.length <= maximumReleases &&
    cache.items.every(isValidUpdate);
}

function createUpdatesService(options = {}) {
  const updatesFile = options.updatesFile || path.join(__dirname, "data", "updates.json");
  const fetchImpl = options.fetchImpl || fetch;
  const timeoutMs = options.timeoutMs || 8000;

  async function readCache() {
    let fileContents;
    try {
      fileContents = await fs.readFile(updatesFile, "utf8");
    } catch (error) {
      if (error.code === "ENOENT") {
        return { cache: null, warning: "" };
      }
      return { cache: null, warning: "The saved updates cache could not be read." };
    }

    try {
      const cache = JSON.parse(fileContents);
      if (!validateCache(cache)) {
        throw new Error("Unexpected cache data.");
      }
      return { cache, warning: "" };
    } catch {
      return { cache: null, warning: "The saved updates cache is invalid; built-in updates are being shown." };
    }
  }

  async function getUpdates() {
    const saved = await readCache();
    return saved.cache
      ? {
          status: "cached",
          message: "Showing the last updates saved on this computer.",
          ...saved.cache
        }
      : {
          status: "fallback",
          message: saved.warning || "No live updates have been saved yet; showing the built-in curated updates.",
          syncedAt: null,
          items: fallbackUpdates
        };
  }

  async function refreshUpdates() {
    const saved = await readCache();
    let items;
    try {
      const response = await fetchImpl(releaseUrl, {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "Gurudev-Learning-Tool"
        },
        signal: AbortSignal.timeout(timeoutMs)
      });
      if (!response.ok) {
        throw new Error(`The releases API returned HTTP ${response.status}.`);
      }
      items = validateReleaseList(await response.json());
    } catch (error) {
      return {
        status: saved.cache ? "offline" : "fallback",
        message: `Refresh failed: ${error.message}. Showing ${saved.cache ? "the last saved updates" : "built-in curated updates"} instead.`,
        syncedAt: saved.cache ? saved.cache.syncedAt : null,
        items: saved.cache ? saved.cache.items : fallbackUpdates
      };
    }

    const cache = { syncedAt: new Date().toISOString(), items };
    try {
      await fs.mkdir(path.dirname(updatesFile), { recursive: true });
      const temporaryFile = `${updatesFile}.${process.pid}.${Date.now()}.tmp`;
      await fs.writeFile(temporaryFile, `${JSON.stringify(cache, null, 2)}\n`, "utf8");
      await fs.rename(temporaryFile, updatesFile);
      return {
        status: "synced",
        message: `Synced ${items.length} official release${items.length === 1 ? "" : "s"} and saved them on this computer.`,
        ...cache
      };
    } catch (error) {
      return {
        status: "error",
        message: `Fetched updates, but could not save the cache: ${error.message}`,
        ...cache
      };
    }
  }

  return { getUpdates, refreshUpdates };
}

module.exports = { createUpdatesService, validateReleaseList };
