const GEMINI_BASE = "https://generativelanguage.googleapis.com/v1beta";

let cachedModels = null;

const SUBJECT_GUIDANCE = {
  "Verbal Intelligence":
    "verbal intelligence MCQs like analogies, synonyms, antonyms, odd-one-out, letter and number series, coding-decoding, and blood relations, in the style of Pakistan armed forces initial tests",
  "Non-Verbal Intelligence":
    "non-verbal intelligence MCQs described fully in text, like number and letter pattern series, odd-one-out patterns, and sequence completion, in the style of Pakistan armed forces initial tests",
  Physics:
    "matric and FSc level physics MCQs covering mechanics, electricity, optics, waves, and modern physics, with simple numeric problems where suitable",
  Biology:
    "matric and FSc level biology MCQs covering cell biology, human physiology, plants, genetics, and ecology",
  Mathematics:
    "matric and FSc level mathematics MCQs covering algebra, trigonometry, geometry, arithmetic, percentages, ratios, and basic calculus concepts",
  "General Knowledge":
    "general knowledge MCQs about Pakistan (history, geography, constitution, armed forces), world geography, science facts, and current affairs basics",
  English:
    "English MCQs covering grammar, vocabulary, synonyms, antonyms, prepositions, sentence correction, and comprehension, in the style of Pakistan armed forces initial tests",
};

export function isGeminiConfigured() {
  return Boolean(process.env.GEMINI_API_KEY);
}

async function pickModels(apiKey) {
  if (cachedModels) return cachedModels;
  const response = await fetch(`${GEMINI_BASE}/models?key=${apiKey}&pageSize=200`);
  if (!response.ok) {
    throw new Error(`Gemini model list failed (${response.status}). API key check karein.`);
  }
  const data = await response.json();
  const usable = (data.models || []).filter(
    (model) =>
      model.supportedGenerationMethods?.includes("generateContent") &&
      /flash/i.test(model.name) &&
      !/pro|image|tts|live|audio/i.test(model.name)
  );
  const lite = usable.filter((model) => /flash-lite/i.test(model.name));
  const rest = usable.filter((model) => !/flash-lite/i.test(model.name));
  const ordered = [...lite, ...rest].map((model) =>
    model.name.replace(/^models\//, "")
  );
  if (!ordered.length) {
    throw new Error("Gemini ka koi free Flash model nahi mila.");
  }
  cachedModels = ordered;
  return cachedModels;
}

export async function getGeminiModelName() {
  if (!isGeminiConfigured()) return null;
  const models = await pickModels(process.env.GEMINI_API_KEY);
  return models[0] || null;
}

function parseGeneratedQuestions(text) {
  const cleaned = text.replace(/```json|```/g, "").trim();
  const start = cleaned.indexOf("[");
  const end = cleaned.lastIndexOf("]");
  if (start === -1 || end === -1) return [];
  try {
    const parsed = JSON.parse(cleaned.slice(start, end + 1));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function validateGeneratedQuestion(item) {
  if (!item || typeof item.question !== "string") return null;
  const question = item.question.trim();
  if (!question || question.length > 2000) return null;
  if (!Array.isArray(item.options) || item.options.length !== 4) return null;
  const options = item.options.map((option) => String(option ?? "").trim());
  if (options.some((option) => !option || option.length > 500)) return null;
  if (new Set(options.map((option) => option.toLowerCase())).size !== 4) return null;
  const correctAnswer = Number(item.correctAnswer);
  if (!Number.isInteger(correctAnswer) || correctAnswer < 0 || correctAnswer > 3) return null;
  const explanation =
    typeof item.explanation === "string" ? item.explanation.trim().slice(0, 2000) : "";
  return { question, options, correctAnswer, explanation };
}

export async function generateQuestionsWithGemini(subject, count) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY set nahi hai. Vercel environment variables mein daalein.");
  }
  const models = await pickModels(apiKey);
  const guidance = SUBJECT_GUIDANCE[subject] || `${subject} MCQs`;
  const prompt = [
    `Generate exactly ${count} brand-new multiple choice questions: ${guidance}.`,
    "Each question must have exactly 4 options and exactly one correct answer.",
    "Make questions clear, factually correct, and varied in topic and difficulty.",
    "Do not repeat questions within the list.",
    "Reply with ONLY a JSON array, no other text. Each item must be:",
    '{"question": "...", "options": ["...", "...", "...", "..."], "correctAnswer": 0, "explanation": "short reason"}',
    "correctAnswer is the 0-based index of the correct option.",
  ].join("\n");

  let data = null;
  let lastError = "";
  for (const model of models) {
    const response = await fetch(
      `${GEMINI_BASE}/models/${model}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.9,
            responseMimeType: "application/json",
          },
        }),
      }
    );
    const body = await response.json().catch(() => ({}));
    if (response.ok) {
      data = body;
      cachedModels = [model, ...models.filter((item) => item !== model)];
      break;
    }
    lastError = body?.error?.message || `HTTP ${response.status}`;
    if (response.status === 400 && /api key/i.test(lastError)) break;
    if (response.status === 403) break;
  }
  if (!data) {
    throw new Error(`Gemini se sawal nahi bane: ${lastError}`);
  }
  const text =
    data?.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("") || "";
  return parseGeneratedQuestions(text)
    .map(validateGeneratedQuestion)
    .filter(Boolean);
}
