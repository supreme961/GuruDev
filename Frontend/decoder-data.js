// Curated, beginner-friendly entries for the Jargon & Updates view.
// Update entries include a dated source so readers can check the original context.
let decoderEntries = [
  {
    id: "context-window",
    type: "term",
    title: "Context window",
    category: "Model basics",
    explanation: "The amount of text and other input a model can consider at one time, including the conversation and any supplied documents.",
    analogy: "Think of it as the model's working desk: only so many pages can be spread out and consulted at once.",
    inspectorTakeaway: "A larger window can fit more material, but it does not guarantee perfect recall or accuracy. Check the model's actual limit and whether your task needs all that context.",
    searchTerms: ["tokens", "long context", "memory"]
  },
  {
    id: "rag",
    type: "term",
    title: "RAG (retrieval-augmented generation)",
    category: "Retrieval",
    explanation: "A system first finds relevant information from a chosen collection, then gives that information to a language model to help form an answer.",
    analogy: "It is like an open-book exam: look up the useful pages first, then write an answer using them.",
    inspectorTakeaway: "RAG can ground answers in selected documents, but retrieval can miss the right passage and the model can still misread it. Inspect the sources and citations.",
    searchTerms: ["search", "documents", "grounding", "retrieval"]
  },
  {
    id: "reasoning-models",
    type: "term",
    title: "Reasoning / thinking models",
    category: "Model basics",
    explanation: "Models or modes tuned to spend more computation on multi-step tasks before giving a final answer. The internal process is not necessarily shown or fully reliable.",
    analogy: "Like allowing a student extra scratch-paper time on a hard problem before they hand in the answer.",
    inspectorTakeaway: "More effort can help on complex tasks and can cost more time or usage. Verify the result; a confident explanation is not proof that each step is correct.",
    searchTerms: ["reasoning", "thinking", "inference"]
  },
  {
    id: "embeddings",
    type: "term",
    title: "Embeddings",
    category: "Retrieval",
    explanation: "A way to turn text, images, or other content into number patterns that place similar meanings near one another for search or comparison.",
    analogy: "Imagine pinning ideas on a map: topics with related meaning are placed close together, even if they use different words.",
    inspectorTakeaway: "Embeddings power semantic search and recommendations. Similarity is a clue, not a fact-check, so inspect what the search actually retrieved.",
    searchTerms: ["vectors", "semantic search", "similarity"]
  },
  {
    id: "system-vs-user-prompt",
    type: "term",
    title: "System prompt vs. user prompt",
    category: "Prompting",
    explanation: "A system prompt sets higher-level instructions or boundaries for an assistant; a user prompt is the request or information supplied by the person using it.",
    analogy: "The system prompt is the workplace handbook; the user prompt is today's task handed to the worker.",
    inspectorTakeaway: "Instructions can have different roles and priorities. Do not assume a user request can override system-level rules, and do not treat hidden prompts as a security boundary by themselves.",
    searchTerms: ["instructions", "roles", "prompt"]
  },
  {
    id: "open-weights-vs-proprietary",
    type: "term",
    title: "Open weights vs. proprietary models",
    category: "Model access",
    explanation: "With open-weight models, trained parameter files are made available under terms that allow certain forms of use. Proprietary models are generally accessed through a provider's product or API rather than downloadable weights.",
    analogy: "Open weights are like receiving a copy of a machine's plans and parts, subject to the license; a proprietary service is like renting access to a machine operated by its owner.",
    inspectorTakeaway: "Open weights can offer deployment control, but they are not automatically open-source in every sense or free to run. Check the license, hardware needs, maintenance, and data handling.",
    searchTerms: ["open source", "closed model", "self-hosting", "license"]
  },
  {
    id: "deepseek-v4-preview",
    type: "update",
    title: "DeepSeek-V4 Preview: open weights and 1M context",
    category: "Ecosystem update",
    publishedAt: "2026-04-24",
    explanation: "DeepSeek announced a V4 preview on April 24, 2026, with open weights and a 1-million-token context window available across its official services. It also described thinking and non-thinking modes.",
    analogy: "It is like a new workshop model arriving with both a downloadable blueprint and a much larger workbench—but the preview label means the design is still being evaluated.",
    inspectorTakeaway: "The update combines two separate choices: access to model weights and a very large input limit. Neither guarantees better answers; compare quality, license terms, hardware or service costs, and preview limitations for your task.",
    sourceName: "DeepSeek API Docs",
    sourceUrl: "https://api-docs.deepseek.com/news/news260424/"
  },
  {
    id: "open-model-ecosystem-2026",
    type: "update",
    title: "Open-model activity grew in early 2026",
    category: "Ecosystem update",
    publishedAt: "2026-08-14",
    explanation: "Hugging Face's Summer 2026 review reported that public model repositories on its platform grew from 2.43 million to 2.96 million over the first seven months of 2026.",
    analogy: "Think of a public model hub like a busy library: more catalog entries mean more choices, but not every book is equally useful or widely read.",
    inspectorTakeaway: "A growing catalog makes it easier to find specialized models, but repository counts alone do not measure quality, safety, or adoption. Check model cards, licenses, and relevant evaluations.",
    sourceName: "Hugging Face Blog",
    sourceUrl: "https://huggingface.co/blog/state-of-open-models-summer-2026",
    searchTerms: ["open models", "model hub", "hugging face", "repository"]
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = decoderEntries;
}
