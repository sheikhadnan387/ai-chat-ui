import type { Model, Tool } from "@/types/chat";

export const MODELS: Model[] = [
  {
    id: "smart",
    name: "Smart",
    description: "Balanced quality and speed for everyday tasks",
  },
  {
    id: "fast",
    name: "Fast",
    description: "Optimized for quick, lightweight replies",
  },
  {
    id: "reasoning",
    name: "Reasoning",
    description: "Extra thinking time for complex problems",
  },
];

export const TOOLS: Tool[] = [
  {
    id: "web-search",
    label: "Web search",
    description: "Search the web for up-to-date information",
  },
  {
    id: "deep-research",
    label: "Deep research",
    description: "Multi-step research across many sources",
  },
  {
    id: "create-image",
    label: "Create image",
    description: "Generate an image from a text prompt",
  },
  {
    id: "study-learn",
    label: "Study and learn",
    description: "Step-by-step explanations for learning",
  },
  {
    id: "canvas",
    label: "Canvas",
    description: "Open a collaborative workspace",
  },
  {
    id: "analyze-files",
    label: "Analyze files",
    description: "Extract insights from uploaded files",
  },
];

const STOP_WORDS = new Set([
  "a", "an", "the", "to", "for", "of", "and", "or", "in", "on", "with",
  "me", "my", "please", "can", "you", "i", "want", "need", "help", "make",
  "create", "build", "write", "some", "is", "are", "how", "what", "explain",
]);

export function generateTitle(message: string): string {
  const cleaned = message.replace(/\s+/g, " ").trim();
  if (!cleaned) return "New chat";

  const words = cleaned
    .split(" ")
    .filter((w) => w.length > 0)
    .filter((w, i) => i < 6 || !STOP_WORDS.has(w.toLowerCase()));

  const title = words.slice(0, 7).join(" ");
  const capitalized = title.charAt(0).toUpperCase() + title.slice(1);
  return capitalized.length > 48
    ? capitalized.slice(0, 48).trimEnd() + "…"
    : capitalized || cleaned.slice(0, 40);
}

const LET_CONST_DEMO = `Great question — this trips up a lot of people coming from other languages.

Both \`let\` and \`const\` are block-scoped, but they differ in whether the binding can be reassigned:

- \`let\` declares a variable that **can** be reassigned later.
- \`const\` declares a variable that **cannot** be reassigned after it's initialized.
- Neither is hoisted the way \`var\` is — both live in the "temporal dead zone" until their declaration runs.
- \`const\` does **not** make objects immutable — you can still mutate properties of a \`const\` object.

Here's a quick example:

\`\`\`javascript
let count = 1;
count = 2; // fine, let can be reassigned

const name = "Ada";
name = "Grace"; // TypeError: Assignment to constant variable

const user = { role: "admin" };
user.role = "editor"; // fine — mutating a property is allowed
\`\`\`

A quick comparison:

| Feature | \`let\` | \`const\` |
|---|---|---|
| Reassignable | Yes | No |
| Block-scoped | Yes | Yes |
| Must initialize at declaration | No | Yes |
| Object properties mutable | Yes | Yes |

**Rule of thumb:** default to \`const\`, and only reach for \`let\` when you know the binding needs to change (like a loop counter or an accumulator).`;

const GENERIC_VARIANTS = [
  (topic: string) => `Sure — I can help you with **${topic}**.

Here's a quick way to think about it:

1. Start by clarifying the goal and constraints.
2. Sketch the smallest version that could work.
3. Iterate from there once you see it in action.

This is currently a UI demonstration, so this reply is mocked — but the layout, formatting, and interaction patterns here are exactly what a real response would use.`,
  (topic: string) => `Happy to help with **${topic}**.

A few things worth considering:

- What's the core requirement vs. a nice-to-have?
- Is there an existing pattern in the codebase to follow?
- What does "done" look like for this?

> This is a UI demonstration — no real model is generating this text yet.`,
  (topic: string) => `Here's a starting point for **${topic}**:

\`\`\`tsx
function Example() {
  return (
    <div className="rounded-lg border p-4">
      <p>Hello from a mocked response.</p>
    </div>
  );
}
\`\`\`

You could extend this by adding props, state, or styling as needed. Let me know if you'd like a different angle.`,
];

function extractTopic(message: string): string {
  const cleaned = message.replace(/\s+/g, " ").trim();
  if (cleaned.length <= 60) return cleaned.toLowerCase().replace(/[.?!]+$/, "");
  return cleaned.slice(0, 60).toLowerCase() + "…";
}

export function getMockResponse(userMessage: string, variantSeed = 0): string {
  const lower = userMessage.toLowerCase();

  if (
    (lower.includes("let") && lower.includes("const")) ||
    lower.includes("difference between let and const")
  ) {
    return LET_CONST_DEMO;
  }

  const topic = extractTopic(userMessage);
  const variant = GENERIC_VARIANTS[variantSeed % GENERIC_VARIANTS.length];
  return variant(topic);
}

export function getRegeneratedResponse(userMessage: string, previousContent: string): string {
  let seed = 0;
  for (let i = 0; i < previousContent.length; i++) seed += previousContent.charCodeAt(i);
  return getMockResponse(userMessage, seed + 1);
}
