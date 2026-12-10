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

The third form will turn useful explanations and personal observations into a searchable learning notebook.

Planned capabilities include:

- Saving decoded terms and explanations
- Adding personal notes and examples
- Assigning categories or tags
- Searching saved items
- Revisiting concepts in a clean, organized list
- Keeping important knowledge available in one personal place

This form will function as a quick-reference pocket dictionary and revision system.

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
3. **Personal Notebook:** The user saves useful information. The app stores the text, category, and personal notes.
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
| **Sprint 3** | Personal Notebook and Persistence, Form 3 | Save and revisit actions, organized saved-items view, search or categories, and browser or local persistence |
| **Sprint 4** | Polish, Responsiveness, and Deployment | Mobile and desktop testing, bug fixes, clear code comments, accessibility basics, and a live shareable URL |
| **Sprint 5** | Iteration and Real-World Refinement | Real AI or API integration after the basics are understood, smarter workflows, UX improvements from daily use, and documented lessons |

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
