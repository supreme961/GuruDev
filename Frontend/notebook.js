const NOTE_STORAGE_KEY = "gurudev.inspector-notes.v1";
const NOTE_TYPES = ["Question", "Analogy", "Takeaway"];
const notebookState = {
  activeType: "All",
  searchText: "",
  notes: [],
  storageAvailable: true,
  storageMode: "browser",
  saving: false
};

const noteForm = document.getElementById("note-form");
const noteTypeInput = document.getElementById("note-type");
const noteTitleInput = document.getElementById("note-title");
const noteBodyInput = document.getElementById("note-body");
const noteTopicInput = document.getElementById("note-topic");
const notebookTopics = document.getElementById("notebook-topics");
const notebookSearch = document.getElementById("notebook-search");
const notebookFilters = document.getElementById("notebook-filters");
const notebookCards = document.getElementById("notebook-cards");
const notebookCounter = document.getElementById("notebook-counter");
const notebookEmpty = document.getElementById("notebook-empty");
const notebookStatus = document.getElementById("notebook-status");
const resetNotesButton = document.getElementById("reset-notes-button");
const saveNoteButton = document.getElementById("save-note-button");

function escapeNotebookHtml(value) {
  const textElement = document.createElement("span");
  textElement.textContent = value;
  return textElement.innerHTML;
}

function createStarterNotes() {
  const now = new Date().toISOString();
  return [
    {
      id: "starter-question",
      type: "Question",
      title: "What does a context window limit?",
      body: "If I give a model a long document, which parts might not fit in its working context?",
      topic: "Context window",
      createdAt: now
    },
    {
      id: "starter-analogy",
      type: "Analogy",
      title: "RAG is like an open-book exam",
      body: "The system looks up useful pages first, then the model uses those pages to help answer. I should still check whether the right pages were found.",
      topic: "RAG",
      createdAt: now
    },
    {
      id: "starter-takeaway",
      type: "Takeaway",
      title: "A confident answer still needs checking",
      body: "A model can sound certain and still be wrong. For important claims, inspect the source or test the result myself.",
      topic: "Inspector mindset",
      createdAt: now
    }
  ];
}

function setNotebookStatus(message, isError) {
  notebookStatus.textContent = message;
  notebookStatus.dataset.error = String(isError);
}

function disableNotebookEditing() {
  notebookState.storageAvailable = false;
  noteForm.querySelectorAll("input, select, textarea, button").forEach((control) => {
    control.disabled = true;
  });
  resetNotesButton.disabled = true;
}

function showStorageError(message) {
  disableNotebookEditing();
  setNotebookStatus(message, true);
  renderNotebook();
}

function isValidNote(note) {
  return note !== null &&
    typeof note === "object" &&
    typeof note.id === "string" &&
    typeof note.title === "string" &&
    typeof note.body === "string" &&
    typeof note.topic === "string" &&
    NOTE_TYPES.includes(note.type) &&
    typeof note.createdAt === "string" &&
    !Number.isNaN(Date.parse(note.createdAt));
}

async function readSavedNotes() {
  const backendAvailable = await window.gurudevApi.ready;
  if (backendAvailable) {
    notebookState.storageMode = "server";
    try {
      const savedNotes = await window.gurudevApi.getNotes();
      if (!Array.isArray(savedNotes) || !savedNotes.every(isValidNote)) {
        throw new Error("The server returned notes in an unexpected format.");
      }
      notebookState.notes = savedNotes;
      setNotebookStatus("Your notes were loaded from the backend JSON file.", false);
    } catch (error) {
      showStorageError(`Server notes could not be loaded: ${error.message} Your data was not changed.`);
    }
    renderNotebook();
    return;
  }

  let savedValue;
  try {
    savedValue = localStorage.getItem(NOTE_STORAGE_KEY);
  } catch (error) {
    showStorageError("Browser storage could not be read. Your saved notes were not changed.");
    return;
  }

  if (savedValue === null) {
    notebookState.notes = createStarterNotes();
    if (writeNotes(notebookState.notes)) {
      setNotebookStatus("Backend offline. Starter notes are saved in this browser.", false);
    }
    return;
  }

  try {
    const parsedNotes = JSON.parse(savedValue);
    if (!Array.isArray(parsedNotes) || !parsedNotes.every(isValidNote)) {
      throw new Error("Saved notes have an unexpected format.");
    }
    notebookState.notes = parsedNotes;
    setNotebookStatus("Your notes were loaded from this browser.", false);
  } catch (error) {
    showStorageError("Saved notes have an invalid format. The saved data was left untouched.");
  }
}

async function writeNotes(notes) {
  notebookState.saving = true;
  saveNoteButton.disabled = true;
  resetNotesButton.disabled = true;
  try {
    if (notebookState.storageMode === "server") {
      await window.gurudevApi.saveNotes(notes);
    } else {
      localStorage.setItem(NOTE_STORAGE_KEY, JSON.stringify(notes));
    }
    return true;
  } catch (error) {
    const location = notebookState.storageMode === "server" ? "server" : "browser storage";
    showStorageError(`Notes could not be saved to ${location}: ${error.message} Your saved notes were not changed.`);
    return false;
  } finally {
    notebookState.saving = false;
    if (notebookState.storageAvailable) {
      saveNoteButton.disabled = false;
      resetNotesButton.disabled = false;
    }
    renderNotebook();
  }
}

function getNotebookTopics() {
  const toolTopics = aiTools.flatMap((tool) => [tool.name, tool.company]);
  const decoderTopics = decoderEntries.map((entry) => entry.title);
  return [...new Set([...toolTopics, ...decoderTopics])].sort((a, b) => a.localeCompare(b));
}

function renderNotebookTopics() {
  notebookTopics.innerHTML = getNotebookTopics()
    .map((topic) => `<option value="${escapeNotebookHtml(topic)}"></option>`)
    .join("");
}

function renderNotebookFilters() {
  const filterOptions = ["All", ...NOTE_TYPES];
  notebookFilters.innerHTML = filterOptions
    .map((type) => {
      const isSelected = type === notebookState.activeType;
      return `
        <button
          class="filter-button${isSelected ? " active" : ""}"
          type="button"
          data-note-type-filter="${escapeNotebookHtml(type)}"
          aria-pressed="${isSelected}"
        >${escapeNotebookHtml(type)}</button>
      `;
    })
    .join("");
}

function getMatchingNotes() {
  const normalizedSearch = notebookState.searchText.trim().toLowerCase();
  return notebookState.notes
    .filter((note) => {
      const matchesType =
        notebookState.activeType === "All" ||
        note.type === notebookState.activeType;
      const searchableText = [note.title, note.body, note.topic, note.type]
        .join(" ")
        .toLowerCase();
      const matchesSearch =
        normalizedSearch === "" || searchableText.includes(normalizedSearch);
      return matchesType && matchesSearch;
    })
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}

function createNotebookCard(note) {
  const topic = note.topic
    ? `<p class="notebook-topic">Topic: ${escapeNotebookHtml(note.topic)}</p>`
    : `<p class="notebook-topic">No linked topic</p>`;
  const createdDate = new Date(note.createdAt).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric"
  });

  return `
    <article class="notebook-card">
      <div class="notebook-card-heading">
        <div>
          <span class="category-tag">${escapeNotebookHtml(note.type)}</span>
          <h3>${escapeNotebookHtml(note.title)}</h3>
        </div>
      </div>
      <p class="notebook-card-body">${escapeNotebookHtml(note.body)}</p>
      <div class="notebook-card-footer">
        ${topic}
        <p class="notebook-date">Added ${escapeNotebookHtml(createdDate)}</p>
        <button
          class="notebook-delete"
          type="button"
          data-delete-note="${escapeNotebookHtml(note.id)}"
          ${notebookState.storageAvailable ? "" : "disabled"}
        >Delete</button>
      </div>
    </article>
  `;
}

function renderNotebook() {
  const matchingNotes = getMatchingNotes();
  notebookCards.innerHTML = matchingNotes.map(createNotebookCard).join("");
  notebookCounter.textContent =
    `Showing ${matchingNotes.length} of ${notebookState.notes.length} notes`;
  notebookEmpty.textContent = notebookState.notes.length === 0
    ? "No notes yet. Add a question, analogy, or takeaway to get started."
    : "No notes match your search. Try another word or choose “All”.";
  notebookEmpty.hidden = matchingNotes.length !== 0;
  notebookCards.hidden = matchingNotes.length === 0;
}

noteForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!notebookState.storageAvailable || notebookState.saving) {
    return;
  }

  const title = noteTitleInput.value.trim();
  const body = noteBodyInput.value.trim();
  if (!title || !body) {
    setNotebookStatus("Add a title and a note before saving.", true);
    (!title ? noteTitleInput : noteBodyInput).focus();
    return;
  }

  const newNote = {
    id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    type: noteTypeInput.value,
    title,
    body,
    topic: noteTopicInput.value.trim(),
    createdAt: new Date().toISOString()
  };
  const updatedNotes = [newNote, ...notebookState.notes];

  if (await writeNotes(updatedNotes)) {
    notebookState.notes = updatedNotes;
    noteForm.reset();
    notebookState.searchText = "";
    notebookSearch.value = "";
    notebookState.activeType = "All";
    renderNotebookFilters();
    renderNotebook();
    const location = notebookState.storageMode === "server" ? "the backend." : "this browser.";
    setNotebookStatus(`Note saved in ${location}`, false);
    noteTitleInput.focus();
  }
});

notebookSearch.addEventListener("input", (event) => {
  notebookState.searchText = event.target.value;
  renderNotebook();
});

notebookFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-note-type-filter]");
  if (!button) {
    return;
  }

  notebookState.activeType = button.dataset.noteTypeFilter;
  renderNotebookFilters();
  renderNotebook();
});

notebookCards.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-delete-note]");
  if (!button || !notebookState.storageAvailable || notebookState.saving) {
    return;
  }

  const updatedNotes = notebookState.notes.filter((note) => note.id !== button.dataset.deleteNote);
  if (await writeNotes(updatedNotes)) {
    notebookState.notes = updatedNotes;
    renderNotebook();
    setNotebookStatus("Note deleted.", false);
  }
});

resetNotesButton.addEventListener("click", async () => {
  if (!notebookState.storageAvailable || notebookState.saving) {
    return;
  }
  if (!window.confirm("Replace your notes with the three starter notes? This removes notes you added.")) {
    return;
  }

  const starterNotes = createStarterNotes();
  if (await writeNotes(starterNotes)) {
    notebookState.notes = starterNotes;
    notebookState.searchText = "";
    notebookSearch.value = "";
    notebookState.activeType = "All";
    renderNotebookFilters();
    renderNotebook();
    setNotebookStatus("Starter notes restored.", false);
  }
});

renderNotebookTopics();
renderNotebookFilters();
renderNotebook();
readSavedNotes();
