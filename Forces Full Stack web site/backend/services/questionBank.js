import biologyQuestions from "../data/biologyQuestions.js";
import englishQuestions from "../data/englishQuestions.js";
import mathematicsQuestions from "../data/mathematicsQuestions.js";
import nonVerbalIntelligenceQuestions from "../data/nonVerbalIntelligence200Questions.js";
import physicsQuestions from "../data/physicsQuestions.js";
import verbalIntelligenceQuestions from "../data/verbalIntelligence200Questions.js";

export const QUESTION_SUBJECTS = [
  "Verbal Intelligence",
  "Non-Verbal Intelligence",
  "Physics",
  "Biology",
  "Mathematics",
  "General Knowledge",
  "English",
];

const worldCapitals = [
  ["Afghanistan", "Kabul"], ["Albania", "Tirana"], ["Argentina", "Buenos Aires"],
  ["Australia", "Canberra"], ["Bangladesh", "Dhaka"], ["Bhutan", "Thimphu"],
  ["Brazil", "Brasilia"], ["Canada", "Ottawa"], ["China", "Beijing"],
  ["Egypt", "Cairo"], ["France", "Paris"], ["Germany", "Berlin"],
  ["India", "New Delhi"], ["Indonesia", "Jakarta"], ["Iran", "Tehran"],
  ["Iraq", "Baghdad"], ["Italy", "Rome"], ["Japan", "Tokyo"],
  ["Jordan", "Amman"], ["Kenya", "Nairobi"], ["Malaysia", "Kuala Lumpur"],
  ["Mexico", "Mexico City"], ["Netherlands", "Amsterdam"], ["Nigeria", "Abuja"],
  ["Norway", "Oslo"], ["Peru", "Lima"], ["Poland", "Warsaw"],
  ["Portugal", "Lisbon"], ["Qatar", "Doha"], ["Russia", "Moscow"],
  ["Saudi Arabia", "Riyadh"], ["South Korea", "Seoul"], ["Spain", "Madrid"],
  ["Sweden", "Stockholm"], ["Switzerland", "Bern"], ["Thailand", "Bangkok"],
  ["Turkey", "Ankara"], ["United Arab Emirates", "Abu Dhabi"],
  ["Ukraine", "Kyiv"], ["Vietnam", "Hanoi"],
];

function makeGeneralKnowledgeQuestion(number) {
  const [country, capital] = worldCapitals[Math.floor((number - 1) / 5) % worldCapitals.length];
  const format = (number - 1) % 5;
  const countryOptions = worldCapitals
    .filter(([name]) => name !== country)
    .slice((number * 3) % 15, (number * 3) % 15 + 3)
    .map(([name]) => name);
  const capitalOptions = worldCapitals
    .filter(([, name]) => name !== capital)
    .slice((number * 3) % 15, (number * 3) % 15 + 3)
    .map(([, name]) => name);
  const formats = [
    [`What is the capital of ${country}?`, capital, capitalOptions],
    [`${capital} is the capital of which country?`, country, countryOptions],
    [`Choose the correct capital city for ${country}.`, capital, capitalOptions],
    [`Which country has ${capital} as its capital?`, country, countryOptions],
    [`Complete the pair: ${country} — ?`, capital, capitalOptions],
  ];
  const [question, answer, distractors] = formats[format];
  const options = [String(answer), ...distractors.map(String)];
  const rotation = number % options.length;

  return {
    question,
    options: [...options.slice(rotation), ...options.slice(0, rotation)],
    correctAnswer: (options.length - rotation) % options.length,
    explanation: `${capital} is the capital of ${country}.`,
  };
}

function toQuestionDocuments(subject, questions) {
  return questions.map((question, index) => ({
    subject,
    number: index + 1,
    question: question.question,
    options: question.options.map(String),
    correctAnswer: question.correctAnswer,
    explanation: question.explanation || "",
  }));
}

export function createDefaultQuestionBanks() {
  return {
    "Verbal Intelligence": toQuestionDocuments(
      "Verbal Intelligence",
      verbalIntelligenceQuestions
    ),
    "Non-Verbal Intelligence": toQuestionDocuments(
      "Non-Verbal Intelligence",
      nonVerbalIntelligenceQuestions
    ),
    Physics: toQuestionDocuments("Physics", physicsQuestions),
    Biology: toQuestionDocuments("Biology", biologyQuestions),
    Mathematics: toQuestionDocuments("Mathematics", mathematicsQuestions),
    "General Knowledge": toQuestionDocuments(
      "General Knowledge",
      Array.from({ length: 200 }, (_, index) => makeGeneralKnowledgeQuestion(index + 1))
    ),
    English: toQuestionDocuments("English", englishQuestions),
  };
}

export async function seedQuestionBankIfNeeded(Question, QuestionBankMetadata) {
  const seedKey = "default-question-banks-v2";
  if (await QuestionBankMetadata.exists({ key: seedKey })) return;

  const banks = createDefaultQuestionBanks();
  const operations = Object.values(banks).flatMap((questions) =>
    questions.map((question) => ({
      updateOne: {
        filter: { subject: question.subject, number: question.number },
        update: { $setOnInsert: question },
        upsert: true,
      },
    }))
  );
  await Question.bulkWrite(operations, { ordered: false });
  await QuestionBankMetadata.create({ key: seedKey });
}

export function serializeQuestion(question) {
  const document = question.toObject ? question.toObject() : question;
  return { ...document, id: String(document._id) };
}
