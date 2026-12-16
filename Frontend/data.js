// This array is the data source for the AI Radar cards.
// Each category name should match a category button in index.html.
let aiTools = [
  {
    id: "google-gemini",
    name: "Gemini",
    company: "Google",
    categories: ["Reasoning", "Coding", "Fast & Low-Cost", "Enterprise / API"],
    mainStrength: "Strong multimodal and reasoning capabilities across text, images, video, and code.",
    bestUseCase: "Research, content workflows, coding help, document analysis, and Google ecosystem apps.",
    pricingTierSummary: "Free access is available, while paid tiers and API usage unlock higher limits and advanced models.",
    oneLineTakeaway: "A practical all-round choice for multimodal tasks and everyday research."
  },
  {
    id: "openai-gpt",
    name: "GPT",
    company: "OpenAI",
    categories: ["Reasoning", "Coding", "Enterprise / API"],
    mainStrength: "Strong general reasoning, coding, writing, and tool-use capabilities.",
    bestUseCase: "Advanced assistants, software development, business workflows, and API applications.",
    pricingTierSummary: "Offers consumer plans, API usage-based pricing, and higher-cost access for advanced models.",
    oneLineTakeaway: "A flexible, well-established choice for general-purpose AI work."
  },
  {
    id: "anthropic-claude",
    name: "Claude",
    company: "Anthropic",
    categories: ["Reasoning", "Coding", "Enterprise / API"],
    mainStrength: "Careful reasoning, long-document understanding, and high-quality writing.",
    bestUseCase: "Document analysis, coding, summarization, and thoughtful long-form assistance.",
    pricingTierSummary: "Personal plans are available alongside API and enterprise options priced by usage.",
    oneLineTakeaway: "A strong option when careful analysis and long-context reading matter."
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    company: "DeepSeek",
    categories: ["Reasoning", "Coding", "Fast & Low-Cost", "Enterprise / API"],
    mainStrength: "Competitive reasoning and coding performance with a strong cost-conscious position.",
    bestUseCase: "Coding assistants, reasoning experiments, and low-cost API prototypes.",
    pricingTierSummary: "Often positioned as low-cost API usage, with free or limited access depending on the product.",
    oneLineTakeaway: "A value-focused choice for developers who want strong coding and reasoning."
  },
  {
    id: "moonshot-kimi",
    name: "Kimi",
    company: "Moonshot AI",
    categories: ["Reasoning", "Coding", "Fast & Low-Cost"],
    mainStrength: "Long-context handling and helpful performance for reading, writing, and code.",
    bestUseCase: "Large documents, research review, Chinese-language tasks, and general assistance.",
    pricingTierSummary: "Free and paid plans may be available, with API pricing varying by model and region.",
    oneLineTakeaway: "Useful for working across large amounts of text and detailed context."
  },
  {
    id: "xai-grok",
    name: "Grok",
    company: "xAI",
    categories: ["Reasoning", "Fast & Low-Cost"],
    mainStrength: "Real-time awareness, direct conversational answers, and social-media context.",
    bestUseCase: "Breaking news, social trends, conversational research, and general questions.",
    pricingTierSummary: "Access is often tied to X subscriptions, while API and enterprise availability varies.",
    oneLineTakeaway: "A direct assistant with especially timely access in supported X products."
  },
  {
    id: "sarvam-ai",
    name: "Sarvam",
    company: "Sarvam AI",
    categories: ["Indian Languages", "Coding", "Enterprise / API"],
    mainStrength: "Models designed for Indian languages, local speech, and regional enterprise needs.",
    bestUseCase: "Hindi and other Indian-language applications, translation, voice, and local services.",
    pricingTierSummary: "Offers developer and enterprise options, with API access and prices defined for specific models.",
    oneLineTakeaway: "A focused choice for Indian-language and India-specific AI experiences."
  },
  {
    id: "ai21-labs",
    name: "Jamba",
    company: "AI21 Labs",
    categories: ["Reasoning", "Coding", "Enterprise / API"],
    mainStrength: "Enterprise language understanding, structured generation, and long-context efficiency.",
    bestUseCase: "Business applications, API integrations, document processing, and governed workflows.",
    pricingTierSummary: "Primarily offers API and enterprise access with model-specific usage pricing.",
    oneLineTakeaway: "A useful enterprise-oriented option for structured language and document workflows."
  },
  {
    id: "meta-llama",
    name: "Llama",
    company: "Meta",
    categories: ["Coding", "Fast & Low-Cost", "Enterprise / API"],
    mainStrength: "Flexible open-weight models that can be self-hosted or customized.",
    bestUseCase: "Private deployments, experimentation, fine-tuning, coding, and local applications.",
    pricingTierSummary: "Model weights may be free to use under a license, while hosting and API services have separate costs.",
    oneLineTakeaway: "A strong choice for builders who want control through open or self-hosted models."
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = aiTools;
}
