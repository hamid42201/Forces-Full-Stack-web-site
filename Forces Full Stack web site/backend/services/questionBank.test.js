import test from "node:test";
import assert from "node:assert/strict";
import {
  createDefaultQuestionBanks,
  QUESTION_SUBJECTS,
  seedQuestionBankIfNeeded,
} from "./questionBank.js";

test("provides 200 valid questions for every separate subject bank", () => {
  const banks = createDefaultQuestionBanks();

  assert.deepEqual(Object.keys(banks), QUESTION_SUBJECTS);
  for (const subject of QUESTION_SUBJECTS) {
    assert.equal(banks[subject].length, 200, `${subject} bank size`);
    assert.ok(banks[subject].every((question) =>
      question.subject === subject
      && question.question
      && question.options.length === 4
      && Number.isInteger(question.correctAnswer)
      && question.correctAnswer >= 0
      && question.correctAnswer < question.options.length
    ), `${subject} questions should be valid`);
  }
});

test("seeds the default banks once and records completion", async () => {
  let markerExists = false;
  let operationCount = 0;
  const fakeQuestionModel = {
    async bulkWrite(operations) {
      operationCount = operations.length;
    },
  };
  const fakeMetadataModel = {
    async exists() {
      return markerExists ? { key: "default-question-banks-v2" } : null;
    },
    async create() {
      markerExists = true;
    },
  };

  await seedQuestionBankIfNeeded(fakeQuestionModel, fakeMetadataModel);
  await seedQuestionBankIfNeeded(fakeQuestionModel, fakeMetadataModel);

  assert.equal(operationCount, QUESTION_SUBJECTS.length * 200);
  assert.equal(markerExists, true);
});

test("seeds newly added subjects when an older bank marker exists", async () => {
  const markers = new Set(["default-question-banks-v1"]);
  let operationCount = 0;
  const fakeQuestionModel = {
    async bulkWrite(operations) {
      operationCount = operations.length;
    },
  };
  const fakeMetadataModel = {
    async exists({ key }) {
      return markers.has(key) ? { key } : null;
    },
    async create({ key }) {
      markers.add(key);
    },
  };

  await seedQuestionBankIfNeeded(fakeQuestionModel, fakeMetadataModel);

  assert.equal(operationCount, QUESTION_SUBJECTS.length * 200);
  assert.ok(markers.has("default-question-banks-v2"));
});
