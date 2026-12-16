// Store the current filter and search values in one small state object.
const appState = {
  activeCategory: "All",
  searchText: ""
};

const searchInput = document.getElementById("search-input");
const filterButtons = document.querySelectorAll(".filter-button");
const cardsGrid = document.getElementById("cards-grid");
const resultCounter = document.getElementById("result-counter");
const emptyState = document.getElementById("empty-state");

// Return text containing the fields a user may search for.
function getSearchableText(tool) {
  return [
    tool.name,
    tool.company,
    tool.mainStrength,
    tool.bestUseCase,
    tool.pricingTierSummary,
    tool.oneLineTakeaway,
    ...tool.categories
  ].join(" ").toLowerCase();
}

// A card is shown only when it matches both the selected category and search text.
function getMatchingTools() {
  const normalizedSearch = appState.searchText.trim().toLowerCase();

  return aiTools.filter((tool) => {
    const matchesCategory =
      appState.activeCategory === "All" ||
      tool.categories.includes(appState.activeCategory);

    const matchesSearch =
      normalizedSearch === "" ||
      getSearchableText(tool).includes(normalizedSearch);

    return matchesCategory && matchesSearch;
  });
}

// Escape text before placing it inside HTML. This keeps rendering predictable.
function escapeHtml(value) {
  const textElement = document.createElement("span");
  textElement.textContent = value;
  return textElement.innerHTML;
}

// Convert one AI tool object into a readable card.
function createCard(tool) {
  const categoryTags = tool.categories
    .map((category) => `<span class="category-tag">${escapeHtml(category)}</span>`)
    .join("");

  return `
    <article class="ai-card">
      <div class="card-topline">
        <div>
          <h2>${escapeHtml(tool.name)}</h2>
          <p class="company-name">${escapeHtml(tool.company)}</p>
        </div>
      </div>

      <div class="category-tags" aria-label="Categories">
        ${categoryTags}
      </div>

      <p class="card-detail">
        <strong>Main strength</strong>
        ${escapeHtml(tool.mainStrength)}
      </p>

      <p class="card-detail">
        <strong>Best use case</strong>
        ${escapeHtml(tool.bestUseCase)}
      </p>

      <p class="card-detail">
        <strong>Pricing tier</strong>
        ${escapeHtml(tool.pricingTierSummary)}
      </p>

      <p class="takeaway">${escapeHtml(tool.oneLineTakeaway)}</p>
    </article>
  `;
}

// Render matching cards and keep the counter and empty state in sync.
function renderTools() {
  const matchingTools = getMatchingTools();

  cardsGrid.innerHTML = matchingTools
    .map((tool) => createCard(tool))
    .join("");

  resultCounter.textContent =
    `Showing ${matchingTools.length} of ${aiTools.length} AI tools`;

  emptyState.hidden = matchingTools.length !== 0;
  cardsGrid.hidden = matchingTools.length === 0;
}

// Update the search value whenever the user types.
searchInput.addEventListener("input", (event) => {
  appState.searchText = event.target.value;
  renderTools();
});

// Update the selected category and active button styling.
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    appState.activeCategory = button.dataset.category;

    filterButtons.forEach((filterButton) => {
      const isSelected = filterButton === button;
      filterButton.classList.toggle("active", isSelected);
      filterButton.setAttribute("aria-pressed", String(isSelected));
    });

    renderTools();
  });
});

// Initial render shows every AI tool.
renderTools();

window.gurudevApi.ready.then(async (isAvailable) => {
  if (!isAvailable) {
    return;
  }

  try {
    const serverTools = await window.gurudevApi.getRadar();
    if (!Array.isArray(serverTools)) {
      throw new Error("The Radar endpoint returned an unexpected data format.");
    }
    aiTools = serverTools;
    renderTools();
    renderNotebookTopics();
  } catch (error) {
    console.error("Could not load Radar data from the backend.", error);
    window.gurudevApi.setStatus(
      "Backend is running, but Radar data could not be loaded. Showing the built-in data instead.",
      true
    );
  }
});
