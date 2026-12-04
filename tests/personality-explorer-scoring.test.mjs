import test from "node:test";
import assert from "node:assert/strict";
import { QUESTIONS, STYLE_PROFILES } from "../src/utils/personality-explorer-data.mjs";
import { scorePersonality, validateQuestionBank } from "../src/utils/personality-explorer-scoring.mjs";

function answersFor({ core = "first", style = "first" } = {}) {
  return Object.fromEntries(QUESTIONS.map((question) => {
    const first = question.axis.length === 2 && ["EI", "SN", "TF", "JP"].includes(question.axis)
      ? core === "first"
      : style === "first";
    return [question.id, question.key === (first ? 1 : -1) ? 5 : 1];
  }));
}

const neutralAnswers = () => Object.fromEntries(QUESTIONS.map((question) => [question.id, 3]));

test("question bank has 60 unique, balanced items and interleaves dimensions", () => {
  assert.equal(QUESTIONS.length, 60);
  assert.equal(new Set(QUESTIONS.map((question) => question.id)).size, 60);
  assert.equal(validateQuestionBank(), true);
  assert.deepEqual(QUESTIONS.slice(0, 4).map((question) => question.axis), ["EI", "SN", "TF", "JP"]);
});

test("first-pole responses select ENTJ and first behavioural poles", () => {
  const result = scorePersonality(answersFor());
  assert.equal(result.type, "ENTJ");
  assert.equal(result.styleCode, "DND");
  assert.equal(result.styleProfile, "Deliberate Independent Deep-focus");
  assert.equal(result.dimensions.EI.score, 100);
});

test("second-pole responses select ISFP and second behavioural poles", () => {
  const result = scorePersonality(answersFor({ core: "second", style: "second" }));
  assert.equal(result.type, "ISFP");
  assert.equal(result.styleCode, "ICW");
  assert.equal(result.dimensions.EI.score, 0);
});

test("neutral responses produce balanced dimensions and deterministic tie breaks", () => {
  const result = scorePersonality(neutralAnswers());
  assert.equal(result.type, "ENTJ");
  assert.equal(result.dimensions.EI.balanced, true);
  assert.equal(result.dimensions.EI.score, 50);
  assert.equal(result.styles.WR.balanced, true);
});

test("rejects missing, invalid, and extra answers", () => {
  const missing = neutralAnswers();
  delete missing.EI01;
  assert.throws(() => scorePersonality(missing), RangeError);

  const invalid = neutralAnswers();
  invalid.EI01 = 6;
  assert.throws(() => scorePersonality(invalid), RangeError);

  const extra = { ...neutralAnswers(), EXTRA: 3 };
  assert.throws(() => scorePersonality(extra), RangeError);
});

test("all eight behavioural-style combinations are represented", () => {
  assert.equal(Object.keys(STYLE_PROFILES).length, 8);
  assert.equal(new Set(Object.keys(STYLE_PROFILES)).size, 8);
});
