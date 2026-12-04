import test from "node:test";
import assert from "node:assert/strict";
import { QUESTIONS, STYLE_PROFILES } from "../src/utils/personality-explorer-data.mjs";
import { scorePersonality, validateQuestionBank } from "../src/utils/personality-explorer-scoring.mjs";

const answersFor = (value) => Object.fromEntries(QUESTIONS.map((question) => [question.id, value]));

test("question bank has 60 unique, balanced items", () => {
  assert.equal(QUESTIONS.length, 60);
  assert.equal(new Set(QUESTIONS.map((question) => question.id)).size, 60);
  assert.equal(validateQuestionBank(), true);
});

test("uniform agreement selects E-N-T-J and first behavioural poles", () => {
  const result = scorePersonality(answersFor(5));
  assert.equal(result.type, "ENTJ");
  assert.equal(result.styleCode, "DND");
  assert.equal(result.styleProfile, "Deliberate Independent Deep-focus");
  assert.equal(result.dimensions.EI.score, 100);
});

test("uniform disagreement selects I-S-F-P and second behavioural poles", () => {
  const result = scorePersonality(answersFor(1));
  assert.equal(result.type, "ISFP");
  assert.equal(result.styleCode, "ICW");
  assert.equal(result.dimensions.EI.score, 0);
});

test("neutral responses produce balanced dimensions and deterministic tie breaks", () => {
  const result = scorePersonality(answersFor(3));
  assert.equal(result.type, "ENTJ");
  assert.equal(result.dimensions.EI.balanced, true);
  assert.equal(result.dimensions.EI.score, 50);
  assert.equal(result.styles.WR.balanced, true);
});

test("rejects missing, invalid, and extra answers", () => {
  const missing = answersFor(3);
  delete missing.EI01;
  assert.throws(() => scorePersonality(missing), RangeError);

  const invalid = answersFor(3);
  invalid.EI01 = 6;
  assert.throws(() => scorePersonality(invalid), RangeError);

  const extra = { ...answersFor(3), EXTRA: 3 };
  assert.throws(() => scorePersonality(extra), RangeError);
});

test("all eight behavioural-style combinations are represented", () => {
  assert.equal(Object.keys(STYLE_PROFILES).length, 8);
  assert.equal(new Set(Object.keys(STYLE_PROFILES)).size, 8);
});
