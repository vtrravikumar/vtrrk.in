import { AXES, QUESTIONS, STYLE_AXES, STYLE_PROFILES } from "./personality-explorer-data.mjs";

const CORE_AXES = Object.keys(AXES);
const STYLE_AXIS_KEYS = Object.keys(STYLE_AXES);

function scoreAxis(items, answers, minSum) {
  let sum = 0;
  for (const item of items) {
    const response = answers[item.id];
    if (!Number.isInteger(response) || response < 1 || response > 5) {
      throw new RangeError(`Answer for ${item.id} must be an integer from 1 to 5.`);
    }
    sum += (response - 3) * item.key;
  }
  const maxAbs = Math.abs(minSum);
  const score = ((sum + maxAbs) / (maxAbs * 2)) * 100;
  const letter = sum >= 0 ? "first" : "second";
  const strength = score >= 70 || score <= 30
    ? "clearer"
    : score >= 56 || score <= 44
      ? "moderate"
      : "close";
  return { sum, score: Math.round(score), preference: letter, strength, balanced: sum === 0 };
}

export function scorePersonality(answers) {
  if (!answers || typeof answers !== "object" || Array.isArray(answers)) {
    throw new TypeError("Answers must be an object keyed by question ID.");
  }
  if (Object.keys(answers).length !== QUESTIONS.length) {
    throw new RangeError(`Exactly ${QUESTIONS.length} answers are required.`);
  }

  const dimensions = {};
  for (const axis of CORE_AXES) {
    const items = QUESTIONS.filter((question) => question.axis === axis);
    dimensions[axis] = scoreAxis(items, answers, -24);
  }

  const type = CORE_AXES.map((axis) => {
    const definition = AXES[axis];
    return dimensions[axis].preference === "first" ? definition.first : definition.second;
  }).join("");

  const styles = {};
  let styleCode = "";
  for (const axis of STYLE_AXIS_KEYS) {
    const items = QUESTIONS.filter((question) => question.axis === axis);
    const result = scoreAxis(items, answers, -8);
    const definition = STYLE_AXES[axis];
    const first = result.preference === "first";
    styles[axis] = {
      ...result,
      label: first ? definition.first : definition.second,
      code: first ? definition.firstCode : definition.secondCode,
    };
    styleCode += styles[axis].code;
  }

  return {
    type,
    dimensions,
    styles,
    styleCode,
    styleProfile: STYLE_PROFILES[styleCode],
  };
}

export function validateQuestionBank() {
  const ids = new Set();
  for (const axis of CORE_AXES) {
    const items = QUESTIONS.filter((question) => question.axis === axis);
    if (items.length !== 12 || items.filter((item) => item.key === 1).length !== 6) return false;
  }
  for (const axis of STYLE_AXIS_KEYS) {
    const items = QUESTIONS.filter((question) => question.axis === axis);
    if (items.length !== 4 || items.filter((item) => item.key === 1).length !== 2) return false;
  }
  for (const item of QUESTIONS) {
    if (ids.has(item.id) || !Number.isInteger(item.key) || ![1, -1].includes(item.key)) return false;
    ids.add(item.id);
  }
  return QUESTIONS.length === 60 && Object.keys(STYLE_PROFILES).length === 8;
}
