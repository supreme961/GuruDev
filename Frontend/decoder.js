const decoderState = {
  activeCategory: "All",
  searchText: ""
};

const viewButtons = document.querySelectorAll(".view-button");
const radarView = document.getElementById("radar-view");
const decoderView = document.getElementById("decoder-view");
const notebookView = document.getElementById("notebook-view");
const decoderSearch = document.getElementById("decoder-search");
const decoderCategories = document.getElementById("decoder-categories");
const decoderCards = document.getElementById("decoder-cards");
const decoderCounter = document.getElementById("decoder-counter");
const decoderEmpty = document.getElementById("decoder-empty");
const updatesStatus = document.getElementById("updates-status");
const refreshUpdatesButton = document.getElementById("refresh-updates");
let baseDecoderEntries = decoderEntries;
let syncedUpdateEntries = [];
let updatesBackendAvailable = false;

function escapeDecoderHtml(value) {
  const textElement = document.createElement("span");
  textElement.textContent = value;
  return textElement.innerHTML;
}

function setActiveView(viewId) {
  [radarView, decoderView, notebookView].forEach((view) => {
    view.hidden = view.id !== viewId;
  });

  viewButtons.forEach((button) => {
    const isSelected = button.dataset.view === viewId;
    button.classList.toggle("active", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
}

function renderDecoderCategories() {
  const categories = [...new Set(decoderEntries.map((entry) => entry.category))];
  const filterOptions = ["All", ...categories];

  decoderCategories.innerHTML = filterOptions
    .map((category) => {
      const isSelected = category === decoderState.activeCategory;
      return `
        <button
          class="filter-button${isSelected ? " active" : ""}"
          type="button"
          data-decoder-category="${escapeDecoderHtml(category)}"
          aria-pressed="${isSelected}"
        >${escapeDecoderHtml(category)}</button>
      `;
    })
    .join("");
}

function getDecoderSearchText(entry) {
  return [
    entry.title,
    entry.type,
    entry.category,
    entry.explanation,
    entry.analogy,
    entry.inspectorTakeaway,
    entry.publishedAt || "",
    entry.sourceName || "",
    ...(entry.searchTerms || [])
  ].join(" ").toLowerCase();
}

function getMatchingDecoderEntries() {
  const normalizedSearch = decoderState.searchText.trim().toLowerCase();

  return decoderEntries.filter((entry) => {
    const matchesCategory =
      decoderState.activeCategory === "All" ||
      entry.category === decoderState.activeCategory;
    const matchesSearch =
      normalizedSearch === "" ||
      getDecoderSearchText(entry).includes(normalizedSearch);

    return matchesCategory && matchesSearch;
  });
}

function createDecoderCard(entry) {
  const updateMetadata = entry.type === "update"
    ? `<p class="decoder-meta">Update · ${escapeDecoderHtml(entry.publishedAt)}</p>`
    : `<p class="decoder-meta">Key term</p>`;
  const sourceLink = entry.sourceUrl
    ? `<p class="decoder-source">Source: <a href="${escapeDecoderHtml(entry.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeDecoderHtml(entry.sourceName)}</a></p>`
    : "";

  return `
    <article class="decoder-card">
      <div class="decoder-card-heading">
        <div>
          ${updateMetadata}
          <h3>${escapeDecoderHtml(entry.title)}</h3>
        </div>
        <span class="category-tag">${escapeDecoderHtml(entry.category)}</span>
      </div>
      <p class="decoder-explanation">${escapeDecoderHtml(entry.explanation)}</p>
      <details>
        <summary>Open analogy &amp; Inspector takeaway</summary>
        <p class="card-detail"><strong>Analogy</strong>${escapeDecoderHtml(entry.analogy)}</p>
        <p class="takeaway"><strong>Inspector takeaway</strong>${escapeDecoderHtml(entry.inspectorTakeaway)}</p>
      </details>
      ${sourceLink}
    </article>
  `;
}

function renderDecoderEntries() {
  const matchingEntries = getMatchingDecoderEntries();

  decoderCards.innerHTML = matchingEntries.map(createDecoderCard).join("");
  decoderCounter.textContent =
    `Showing ${matchingEntries.length} of ${decoderEntries.length} entries`;
  decoderEmpty.hidden = matchingEntries.length !== 0;
  decoderCards.hidden = matchingEntries.length === 0;
}

function renderUpdateItems(items) {
  const entriesById = new Map(baseDecoderEntries.map((entry) => [entry.id, entry]));
  items.forEach((item) => entriesById.set(item.id, item));
  decoderEntries = [...entriesById.values()];
  renderDecoderCategories();
  renderDecoderEntries();
  renderNotebookTopics();
}

function showUpdateStatus(payload) {
  const syncTime = payload.syncedAt && !Number.isNaN(Date.parse(payload.syncedAt))
    ? ` Last successful sync: ${new Date(payload.syncedAt).toLocaleString()}.`
    : "";
  updatesStatus.textContent = `${payload.message}${syncTime}`;
  updatesStatus.dataset.state = payload.status;

  if (Array.isArray(payload.items)) {
    syncedUpdateEntries = payload.items;
    renderUpdateItems(syncedUpdateEntries);
  }
}

function showUpdateError(message) {
  updatesStatus.textContent = message;
  updatesStatus.dataset.state = "error";
}

viewButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveView(button.dataset.view);
  });
});

decoderSearch.addEventListener("input", (event) => {
  decoderState.searchText = event.target.value;
  renderDecoderEntries();
});

decoderCategories.addEventListener("click", (event) => {
  const button = event.target.closest("[data-decoder-category]");
  if (!button) {
    return;
  }

  decoderState.activeCategory = button.dataset.decoderCategory;
  renderDecoderCategories();
  renderDecoderEntries();
});

renderDecoderCategories();
renderDecoderEntries();

window.gurudevApi.ready.then(async (isAvailable) => {
  updatesBackendAvailable = isAvailable;
  refreshUpdatesButton.disabled = !isAvailable;
  if (!isAvailable) {
    showUpdateStatus({
      status: "fallback",
      message: "Backend offline. Showing built-in curated updates; start the server to refresh."
    });
    return;
  }

  try {
    const serverEntries = await window.gurudevApi.getJargon();
    if (!Array.isArray(serverEntries)) {
      throw new Error("The Jargon endpoint returned an unexpected data format.");
    }
    baseDecoderEntries = serverEntries;
    renderUpdateItems(syncedUpdateEntries);
  } catch (error) {
    console.error("Could not load Jargon data from the backend.", error);
    window.gurudevApi.setStatus(
      "Backend is running, but Jargon data could not be loaded. Showing the built-in data instead.",
      true
    );
  }

  try {
    const updatePayload = await window.gurudevApi.getUpdates();
    if (!Array.isArray(updatePayload.items) ||
        !["cached", "fallback"].includes(updatePayload.status) ||
        typeof updatePayload.message !== "string") {
      throw new Error("The updates endpoint returned an unexpected response.");
    }
    showUpdateStatus(updatePayload);
  } catch (error) {
    console.error("Could not load saved ecosystem updates.", error);
    showUpdateError("Saved updates could not be loaded. Built-in curated updates are still available.");
  }
});

refreshUpdatesButton.addEventListener("click", async () => {
  if (!updatesBackendAvailable) {
    return;
  }

  refreshUpdatesButton.disabled = true;
  updatesStatus.textContent = "Refreshing official Hugging Face releases...";
  updatesStatus.dataset.state = "loading";
  try {
    const updatePayload = await window.gurudevApi.refreshUpdates();
    if (!Array.isArray(updatePayload.items) ||
        !["synced", "offline", "fallback", "error"].includes(updatePayload.status) ||
        typeof updatePayload.message !== "string") {
      throw new Error("The refresh endpoint returned an unexpected response.");
    }
    showUpdateStatus(updatePayload);
  } catch (error) {
    console.error("Could not refresh ecosystem updates.", error);
    showUpdateError("Refresh failed. Existing curated and saved updates remain available.");
  } finally {
    refreshUpdatesButton.disabled = !updatesBackendAvailable;
  }
});
