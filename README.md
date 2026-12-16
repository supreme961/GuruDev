# Gurudev

> A personal learning companion that makes the world of AI simpler, more structured, and easier to understand.

**Gurudev** is a personal learning web project designed primarily for the builder's own use through **dogfooding**. Its purpose is to cut through the noise around AI companies, models, pricing tiers, technical jargon, and news updates.

The project follows a relaxed learning journey of roughly six months. There is no exam pressure, and understanding how things work is more important than moving quickly.

---

## Project Overview

The AI landscape changes quickly. Every day brings:

- New AI companies and models
- Frequently changing capabilities
- Different plans, tiers, and prices
- Technical terms that can feel confusing
- Large volumes of news updates that are difficult to evaluate

Gurudev exists to reduce that noise and provide clear, practical, beginner-friendly information.

The project helps a user:

- Discover which AI company or model is strong for a specific task
- Understand what an AI capability or technical term actually means
- Compare everyday use cases without becoming overwhelmed
- Turn confusing news or paragraphs into plain-language explanations
- Save learned concepts and revisit them later

### Inspector and Learner Mindset

Gurudev is not just a project about asking AI to write code. It follows an **Inspector + Learner** mindset:

| Role | Responsibility |
|---|---|
| **Learner** | Learn each new concept step by step |
| **Builder** | Create small, useful, working pieces |
| **Inspector** | Understand how code, data, and application flows work internally |
| **Reviewer** | Test results, identify mistakes, and improve the next version |

AI is used as an assistant, but generated work will not be copied blindly. The builder asks: **How does this work? What is happening internally? Can this be made simpler or clearer?**

Progress matters more than speed. The goal is confidence, practical skill, and a deeper understanding of the systems being built.

---

## Three Evolutionary Forms

Gurudev will evolve through three forms. The first form should be a small, usable MVP, with more features added only after the basic experience works reliably.

### Form 1: Single-Page AI Radar and Cheat-Sheet

The AI Radar will be Gurudev's first live web experience. It will introduce key AI companies and models in a clean, searchable format.

Example organizations and models include:

- Google and Gemini
- OpenAI
- Anthropic and Claude
- DeepSeek
- Kimi and Moonshot
- Sarvam AI
- AI21 Labs
- Additional relevant companies and models over time

Each card can explain the following in beginner-friendly language:

| Information | Example |
|---|---|
| Company or model | OpenAI or GPT family |
| Main strength | Coding, reasoning, speed, cost efficiency, or enterprise use |
| Typical use case | Everyday chat, coding, API development, or business applications |
| Search or filter category | Coding, fast and cheap, Indian languages, API, or professional use |
| One-line takeaway | Why someone might consider the model |

Initial Form 1 features:

- A clean card or grid layout
- A small list of useful company and model details
- Search by name or keyword
- Simple filters for important use cases
- Clear summaries of strengths and limitations

### Form 2: AI Jargon and Update Decoder

The second form will help users decode confusing AI terms, paragraphs, and news snippets.

Sprint 2 starts with a local, curated library of terms and sourced ecosystem updates. It keeps the Form 1 page and adds a separate Jargon & Updates view with search, category filters, and expandable analogies and Inspector takeaways. This first step does not claim to interpret arbitrary pasted text or use an AI service.

The longer-term decoder flow can:

1. Paste a technical term or phrase.
2. Paste a news line or complex paragraph.
3. Select a decode or explain action.
4. Read the result in a clear, structured format.

Example output structure:

- **Simple meaning:** What the term means in everyday words
- **Useful for:** The problem or situation it relates to
- **Worth attention:** Whether it matters now or is mostly background noise
- **Beginner takeaway:** A practical summary in one or two sentences

Examples of topics that could be decoded include “context window,” “model reasoning,” “AI agents,” “open weights,” and “API pricing.”

### Form 3: Personal AI Notebook and Pocket Dictionary

Form 3 turns useful explanations and personal observations into a searchable learning notebook. Sprint 3 starts with personal Inspector notes: questions, analogies, and takeaways that can optionally be linked to a topic. Notes can be searched, filtered by type, deleted, and restored to the starter examples.

The notebook is stored in this browser with `localStorage`; it is not an account, cloud backup, or automatic save of Decoder cards. Future steps can add actions to save a decoded term and its explanation directly.

### Minimum Viable Product Approach

The MVP, or Minimum Viable Product, is the smallest useful version that can be used and tested end to end.

The initial MVP should contain:

- One clean main screen
- A focused set of core companies and terms
- Two primary actions: search or filter, and explain or save
- Clear text and readable card layouts
- A simple, reliable flow from input to output

Advanced features will come later. The priority is to build one useful screen that works well before expanding the system.

---

## How It Works

### User Workflow

```text
User input or selection
        |
        v
Search, filter, or decoder logic
        |
        v
Relevant cards or plain-language explanation
        |
        v
Clear, jargon-free output
        |
        v
Save, organize, or revisit personal notes
```

### Feature-Level Flow

1. **AI Radar:** The user searches or applies filters. The app compares the input with stored company and model data and displays matching cards.
2. **Jargon Decoder:** The user pastes text or selects a term. The decoding logic or AI integration creates a structured, plain-language explanation.
3. **Personal Notebook:** The user writes a question, analogy, or takeaway. Sprint 3 stores the note in this browser; Sprint 4 can store it in the backend's JSON file instead.
4. **Revision:** The user opens the notebook, searches saved items, and reviews previous concepts.

### Builder Workflow

The builder will develop the project in small, inspectable steps:

1. Choose one small feature or sprint goal.
2. Give AI a clear and focused prompt.
3. Review the generated code instead of copying it blindly.
4. Separate the HTML, CSS, JavaScript, data, and application logic mentally.
5. Test the result in the browser and browser console.
6. Inspect errors, empty states, and unexpected behavior.
7. Simplify or rewrite unclear parts.
8. Add comments only where they help explain the code.
9. Commit a working feature and deploy it to a shareable URL.

This workflow moves beyond trial-and-error copying. The objective is to understand each feature, test it, improve it, and eventually maintain it independently.

---

## Development Roadmap in Sprints

Each sprint is a manageable milestone that should produce a useful working part of the project.

| Sprint | Focus | Practical deliverables |
|---|---|---|
| **Sprint 1** | Foundation and AI Radar UI, Form 1 MVP | Project folder setup, basic HTML, CSS, and JavaScript structure, main layout, company and model data, and working search and filters |
| **Sprint 2** | Jargon and Update Decoder, Form 2 | A curated searchable glossary and update library, category filters, expandable explanations, dated source links, and inspection of empty and mobile states |
| **Sprint 3** | Personal Notebook and Persistence, Form 3 | **Implemented:** personal Inspector notes, starter examples, type filters, search, delete/reset, and browser persistence |
| **Sprint 4** | First Backend and Frontend Integration | A lightweight Node.js API, server-backed notebook notes saved as JSON, shared Radar/Jargon data, offline browser fallback, and an Inspector walkthrough |
| **Sprint 5** | Real-World Release Sync | Refresh validated official Hugging Face Transformers releases through GitHub's API, cache them locally, and keep the Decoder useful when refresh fails |

### Sprint 3: Inspector Notebook

The notebook is a separate third view in the existing single page. It does not change the Radar or Decoder data, searches, filters, or cards.

#### Small, inspectable architecture

- `Frontend/index.html` adds the Notebook tab, note form, topic suggestions, filters, and saved-note area.
- `Frontend/decoder.js` now switches among the three page views; the Radar and Decoder each keep their own search and filter state.
- `Frontend/notebook.js` owns notebook state, starter notes, validation, search/filtering, rendering, and browser storage.
- `Frontend/style.css` styles the new form and notes using the existing page colors, borders, and responsive breakpoints.

Each saved note has an `id`, `type` (`Question`, `Analogy`, or `Takeaway`), `title`, `body`, optional `topic`, and `createdAt` date. The topic field offers Radar and Decoder terms as suggestions, but can also contain any text.

#### How state and browser storage stay in sync

1. On first visit, the notebook checks the `gurudev.inspector-notes.v1` browser storage key. If it does not exist, three starter notes are saved there and shown.
2. On later visits, the saved JSON is read and checked before it is displayed. The starter notes are not added again after a user deletes them all.
3. Creating or deleting a note first writes the proposed list to storage. The on-screen list changes only if that write succeeds.
4. If browser storage is blocked, unavailable, or contains invalid data, the notebook shows an error and disables editing rather than silently replacing saved notes.
5. “Reset to starter notes” asks for confirmation before replacing personal notes. Each note also has its own Delete button.

`localStorage` is specific to the current browser and website origin. It survives a page reload, but it does not sync across devices or browsers and can be cleared by browser settings. Sprint 4 keeps this as the fallback when the backend is offline.

#### Inspector walkthrough

1. Open **Inspector Notebook** and review the three examples. Their different types appear as filter buttons.
2. Enter a title and note, optionally choose a suggested topic, then save. A whitespace-only title or note is rejected; both fields are required.
3. Search for text from the title, note, type, or topic, or select a type filter. Use **All** to clear the type filter.
4. Reload the page and check that the note remains. Switch to AI Radar and Jargon & Updates to confirm their searches and cards are still present.
5. Delete one note to remove just that item. Use **Reset to starter notes** to replace the full list after confirming.

### Sprint 4: First Backend

Sprint 4 adds a small Node.js server using only Node's built-in HTTP and file-system modules. It serves the existing frontend and its API from the same address, so a beginner can follow a request without adding a framework, database, build step, or CORS configuration. Radar and Jargon stay in their existing frontend data files; the server imports those same files rather than maintaining a second copy.

#### Repository layout

```text
GuruDev/
|-- .gitignore
|-- README.md
|-- Frontend/
|   |-- index.html
|   |-- style.css
|   |-- data.js
|   |-- decoder-data.js
|   |-- api.js
|   |-- app.js
|   |-- decoder.js
|   `-- notebook.js
`-- backend/
    |-- server.js
    |-- updates.js
    |-- server.test.js
    |-- package.json
    `-- data/
        |-- notes.json
        `-- updates.json (created locally after a successful refresh)
```

#### Request and response flow

```text
Browser page (served from 127.0.0.1:3000)
        |  GET /api/radar, /api/jargon, or /api/notes
        |  PUT /api/notes to save notebook changes
        v
backend/server.js
        |  validates the request and selects a route
        +--> Radar/Jargon: reads the existing frontend data modules
        `--> Notebook: reads/writes backend/data/notes.json
        |
        v
JSON response --> frontend renders the result and status
```

`backend/data/notes.json` is a small, human-readable file, not a database. The server listens on `127.0.0.1` (this computer only) by default. When the page is opened directly as a file, or the API is unavailable, the frontend continues to use its bundled Radar/Jargon data and the Sprint 3 browser notebook.

#### API routes

| Method | Route | What it does |
|---|---|---|
| `GET` | `/api/health` | Confirms the server is responding |
| `GET` | `/api/radar` | Returns the Radar entries from `Frontend/data.js` |
| `GET` | `/api/jargon` | Returns glossary and update entries from `Frontend/decoder-data.js` |
| `GET` | `/api/notes` | Returns saved notes; a missing notes file behaves like an empty list |
| `PUT` | `/api/notes` | Validates and replaces the notes list in the JSON file |

Notes are checked for a supported type, required text, field limits, valid dates, unique IDs, and a maximum list size. Invalid JSON or invalid note data receives an error response and does not replace the saved file.

#### Start and test it (Windows PowerShell)

Install Node.js 18 or newer first. From the repository root, start the server:

```powershell
cd .\backend
npm start
```

Keep that terminal open. Open **http://127.0.0.1:3000** in a browser. Use a second PowerShell terminal to test the routes:

```powershell
Invoke-RestMethod http://127.0.0.1:3000/api/health
Invoke-RestMethod http://127.0.0.1:3000/api/radar
Invoke-RestMethod http://127.0.0.1:3000/api/jargon
Invoke-RestMethod http://127.0.0.1:3000/api/notes
```

To try a server-side save, then read the result:

```powershell
$note = @{
  id = "inspector-test"
  type = "Takeaway"
  title = "My first API save"
  body = "The browser sent this note to the local server."
  topic = "Backend"
  createdAt = (Get-Date).ToUniversalTime().ToString("o")
}
$body = ConvertTo-Json -InputObject @($note) -Depth 4
Invoke-RestMethod -Uri http://127.0.0.1:3000/api/notes -Method Put -ContentType "application/json" -Body $body
Invoke-RestMethod http://127.0.0.1:3000/api/notes
```

Run the focused automated API tests from `backend/` in another terminal:

```powershell
npm test
```

The first successful note save writes `backend/data/notes.json`. If that file is missing, `GET /api/notes` returns an empty list; it does not invent or overwrite notes. If the file contains broken JSON, the server reports an error instead of silently replacing it.

#### Inspector walkthrough and edge cases

1. Start the server and open the page at `http://127.0.0.1:3000`. Check the status message at the top, then open the browser developer tools' **Network** tab and reload. Find `health`, `radar`, `jargon`, and `notes`; inspect their status codes and JSON responses.
2. Save a notebook item, refresh, and inspect `backend/data/notes.json`. Delete the note in the page and check that the JSON file changes. The UI only changes after the server confirms the save.
3. Stop the server and open `Frontend/index.html` directly. Confirm the top status explains that the backend is offline, Radar/Jargon still render, and notebook edits continue using this browser's local storage. This fallback does not sync the browser's notes into the server automatically.
4. Restart the server and check the API again. If notes are not loading, inspect the server terminal and the browser's Network response; a missing JSON file is treated as an empty list, while invalid JSON is an explicit server error.
5. To see input validation, send an invalid request from PowerShell:

   ```powershell
   Invoke-RestMethod -Uri http://127.0.0.1:3000/api/notes -Method Put -ContentType "application/json" -Body '[{"type":"Unknown","title":"","body":3}]'
   ```

   It should return HTTP 400 and leave the existing notes unchanged.
6. If the page cannot connect, check that the server terminal is still running, that the address is exactly `127.0.0.1:3000`, and that no other process is already using port 3000. Use the backend-served page for API mode; opening the HTML through another development server uses a different origin and keeps the browser-only fallback.

The API is intentionally local and unauthenticated for learning. Do not expose this development server to the public internet or treat the JSON file as a secure multi-user database.

### Sprint 5: Real-World Release Sync

Sprint 5 adds one narrow external integration to the existing Jargon & Updates view: a manual refresh of official [Hugging Face Transformers releases](https://api.github.com/repos/huggingface/transformers/releases?per_page=5), retrieved from GitHub's structured Releases API. This gives the project a real, checkable update feed without scraping pages, introducing a model/AI API, or asking for a token. The frontend calls only the local backend; the backend owns the external request, validation, timeout, and cache.

#### Data flow

```text
Decoder page loads or user selects "Refresh official updates"
        |
        v
Frontend -> GET /api/updates
        |    POST /api/updates/refresh
        v
Backend requests the fixed GitHub Releases API URL
        |  checks HTTP response, JSON shape, fields, links, and dates
        v
backend/data/updates.json (atomic local cache)
        |
        v
Validated update cards + sync state -> Decoder
```

The refresh gets at most five releases, has an eight-second timeout, and accepts only release links for the expected GitHub project. The server converts each release into the Decoder's existing update shape, keeping the source link and release date visible. It does not interpret release notes as independently verified claims.

`GET /api/updates` returns the last saved feed, or the already-curated Decoder updates if no good cache exists. `POST /api/updates/refresh` fetches a fresh batch. If GitHub is unreachable, times out, returns an HTTP error, or sends invalid data, the server keeps the previous cache (or the curated updates) and returns a visible fallback status instead of replacing good data. A successful response is written to a temporary file and renamed into place so an interrupted write is less likely to corrupt the cache.

The Decoder displays the state beside a **Refresh official updates** button: initial/cached data, **synced** (with its time), **offline/fallback**, **loading**, or **error**. Reloading reads the persisted cache; it does not automatically make another external request. The original curated entries remain available alongside the live release cards.

#### Routes and configuration

| Method | Route | What it does |
|---|---|---|
| `GET` | `/api/updates` | Reads the validated local release cache or returns curated fallback updates |
| `POST` | `/api/updates/refresh` | Fetches, validates, maps, and saves the latest official releases |

No API key or `.env` file is needed. The existing `PORT` variable can change the local server port; the external request timeout is kept at eight seconds in `backend/updates.js`. GitHub's unauthenticated API has a per-IP rate limit, so use the manual button only when you want fresh data rather than polling. The source URL is fixed in the backend; the UI cannot supply arbitrary URLs.

The root [.gitignore](.gitignore) excludes `.env` files, dependencies, temporary cache writes, and `backend/data/updates.json`. The generated cache is local runtime data and should not be committed. Do not put access tokens or other secrets in frontend files; if a future private API needs a key, keep it in an ignored backend-only environment file and never expose it to browser JavaScript.

#### Run and test

Start the backend as in Sprint 4:

```powershell
cd .\backend
npm start
```

Open **http://127.0.0.1:3000**, select **Jargon & Updates**, then use **Refresh official updates**. In another terminal, inspect the JSON responses:

```powershell
Invoke-RestMethod http://127.0.0.1:3000/api/updates
Invoke-RestMethod -Uri http://127.0.0.1:3000/api/updates/refresh -Method Post
Get-Content .\backend\data\updates.json
```

Run the backend tests from `backend/`:

```powershell
npm test
```

#### Inspector test checklist

1. **Normal refresh:** Start with network access, open the Decoder, press refresh once, and check the status, release dates, titles, and source links. Open a release link and compare its card to the official release page.
2. **Saved reload:** Reload the browser page. Confirm the saved release cards appear with their last-sync time and that the refresh button remains available.
3. **External failure:** Disconnect the network or use the request while GitHub is unavailable. The UI should say offline/fallback, keep the last cached or curated cards visible, and the server should remain responsive.
4. **Timeout:** The external request is capped at eight seconds. The test suite also injects a slow source and verifies that the last good cache remains available.
5. **Invalid data:** The release mapper rejects missing fields, invalid dates, unexpected links, and malformed release data. `npm test` includes a deliberately invalid source response; no arbitrary import URL is exposed to the browser.
6. **No previous cache:** With no `backend/data/updates.json`, check that the existing curated updates still appear. A failed refresh must not create a broken cache.
7. **Existing features:** Search/filter the Decoder after a sync, switch to Radar and Notebook, and verify those sections still work. Open `Frontend/index.html` directly to confirm the backend-offline curated fallback and the Sprint 4 browser notebook remain usable.

### Suggested Sprint Rhythm

- **Start:** Define the exact feature and desired result.
- **Build:** Implement it in small, working chunks.
- **Inspect:** Read the code and trace the UI and data flow.
- **Test:** Check success cases, empty input, invalid input, and mobile layouts.
- **Review:** Identify anything to simplify or refactor.
- **Document:** Record one or two lessons learned.

---

## How to Inspect and Learn While Building

Use these Inspector questions after AI generates code or after completing a feature. The checklist is designed to reveal how the system works rather than treating code as a mystery.

### Structure Questions

- Which files exist, and what responsibility does each file have?
- Which HTML elements create the visible page structure?
- Which CSS rules control layout and visual appearance?
- Which JavaScript functions handle user actions and application state?

### Data Questions

- Where is the company and model data stored?
- How does search or filtering read and compare that data?
- What happens when a data entry is missing or incorrect?
- Which values are static, and which values may change over time?

### Flow Questions

- What happens immediately after the user clicks a button?
- How does input move from the interface into the application logic?
- How does the result travel from the logic back into the interface?
- Where does saved data go, and how is it restored after a refresh?

### Error and Quality Questions

- What does the app show for empty input?
- What happens if a button is clicked repeatedly?
- How should the app behave if an API is unavailable?
- Do cards and text remain readable on mobile screens?
- Are loading, success, and error states clearly separated?

### Learning Questions

- Which part of the code is not yet understood?
- Can the feature be recreated with a small, simpler example?
- Can the same feature be changed confidently without guessing?
- Did this sprint improve both technical skills and confidence?
- What was learned in this sprint that should be documented for future reference?
