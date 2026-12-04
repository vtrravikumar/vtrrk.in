/**
 * Original VTRRK Personality Explorer question bank.
 * Keys: EI (E + / I -), SN (N + / S -), TF (T + / F -), JP (J + / P -).
 * Behavioural scales: WR (Deliberate + / Iterative -),
 * CO (Independent + / Collaborative -), AT (Deep-focus + / Wide-scan -).
 * This is an exploratory, non-validated self-reflection questionnaire.
 */
export const RESPONSE_SCALE = Object.freeze([
  { value: 1, label: "Strongly disagree" },
  { value: 2, label: "Somewhat disagree" },
  { value: 3, label: "It depends / neither" },
  { value: 4, label: "Somewhat agree" },
  { value: 5, label: "Strongly agree" },
]);

export const AXES = Object.freeze({
  EI: { first: "E", second: "I", firstName: "Extraversion", secondName: "Introversion" },
  SN: { first: "N", second: "S", firstName: "Intuition", secondName: "Sensing" },
  TF: { first: "T", second: "F", firstName: "Thinking", secondName: "Feeling" },
  JP: { first: "J", second: "P", firstName: "Judging", secondName: "Perceiving" },
});

export const STYLE_AXES = Object.freeze({
  WR: { first: "Deliberate", second: "Iterative", firstCode: "D", secondCode: "I" },
  CO: { first: "Independent", second: "Collaborative", firstCode: "N", secondCode: "C" },
  AT: { first: "Deep-focus", second: "Wide-scan", firstCode: "D", secondCode: "W" },
});

export const QUESTIONS = Object.freeze([
  { id: "EI01", axis: "EI", key: 1, prompt: "I feel energised when a conversation brings several people into the same discussion." },
  { id: "SN01", axis: "SN", key: 1, prompt: "I notice patterns or connections that may not be obvious at first." },
  { id: "TF01", axis: "TF", key: 1, prompt: "When deciding, I first look for the most consistent and logical explanation." },
  { id: "JP01", axis: "JP", key: 1, prompt: "I feel more settled when I have a clear plan for the day." },
  { id: "EI02", axis: "EI", key: -1, prompt: "I usually need quiet time after a socially busy day to feel restored." },
  { id: "SN02", axis: "SN", key: -1, prompt: "I trust information I can verify through direct observation." },
  { id: "TF02", axis: "TF", key: -1, prompt: "I give substantial weight to how a decision will affect the people involved." },
  { id: "JP02", axis: "JP", key: -1, prompt: "I prefer to keep room in my day for unexpected opportunities." },
  { id: "EI03", axis: "EI", key: 1, prompt: "I often clarify my thoughts by talking them through with someone." },
  { id: "SN03", axis: "SN", key: 1, prompt: "I enjoy exploring what a situation could become, beyond what it is now." },
  { id: "TF03", axis: "TF", key: 1, prompt: "I am comfortable challenging an idea when the reasoning does not hold up." },
  { id: "JP03", axis: "JP", key: 1, prompt: "I like to finish one stage before moving on to the next." },
  { id: "EI04", axis: "EI", key: -1, prompt: "I prefer to think something through privately before discussing it." },
  { id: "SN04", axis: "SN", key: -1, prompt: "Specific examples help me understand an idea better than broad theories." },
  { id: "TF04", axis: "TF", key: -1, prompt: "I try to understand the personal values behind someone's point of view." },
  { id: "JP04", axis: "JP", key: -1, prompt: "I often keep several options open until I have more information." },
  { id: "EI05", axis: "EI", key: 1, prompt: "In a new group, I am comfortable starting conversations." },
  { id: "SN05", axis: "SN", key: 1, prompt: "I naturally connect separate ideas into a larger picture." },
  { id: "TF05", axis: "TF", key: 1, prompt: "Fairness often means applying the same principles consistently." },
  { id: "JP05", axis: "JP", key: 1, prompt: "I usually make decisions promptly once I have enough information." },
  { id: "EI06", axis: "EI", key: -1, prompt: "I tend to enjoy a few meaningful conversations more than meeting many people." },
  { id: "SN06", axis: "SN", key: -1, prompt: "I prefer instructions that explain the concrete steps to follow." },
  { id: "TF06", axis: "TF", key: -1, prompt: "Fairness sometimes means adapting an approach to people's different needs." },
  { id: "JP06", axis: "JP", key: -1, prompt: "I prefer to delay a final choice if exploring further may improve it." },
  { id: "EI07", axis: "EI", key: 1, prompt: "I often look for opportunities to exchange ideas with others." },
  { id: "SN07", axis: "SN", key: 1, prompt: "I am drawn to possibilities, concepts, and emerging trends." },
  { id: "TF07", axis: "TF", key: 1, prompt: "In a disagreement, I focus first on clarifying the facts and logic." },
  { id: "JP07", axis: "JP", key: 1, prompt: "Deadlines and milestones help me organise my effort." },
  { id: "EI08", axis: "EI", key: -1, prompt: "I am comfortable spending long stretches absorbed in my own thoughts." },
  { id: "SN08", axis: "SN", key: -1, prompt: "I pay close attention to practical details that others may overlook." },
  { id: "TF08", axis: "TF", key: -1, prompt: "In a disagreement, I focus first on understanding what matters to each person." },
  { id: "JP08", axis: "JP", key: -1, prompt: "I work comfortably when the path emerges as I go." },
  { id: "WR01", axis: "WR", key: 1, prompt: "Before starting an important task, I prefer to think through the approach." },
  { id: "CO01", axis: "CO", key: 1, prompt: "I do my best work when I can own a task and make decisions independently." },
  { id: "AT01", axis: "AT", key: 1, prompt: "I enjoy concentrating deeply on one subject for an extended period." },
  { id: "WR02", axis: "WR", key: -1, prompt: "I learn what works best by making a first attempt and adjusting." },
  { id: "CO02", axis: "CO", key: -1, prompt: "I do my best work when I can exchange ideas and build with others." },
  { id: "AT02", axis: "AT", key: -1, prompt: "I enjoy exploring several topics and noticing connections between them." },
]);

export const STYLE_PROFILES = Object.freeze({
  DND: "Deliberate Independent Deep-focus",
  DNW: "Deliberate Independent Wide-scan",
  DCD: "Deliberate Collaborative Deep-focus",
  DCW: "Deliberate Collaborative Wide-scan",
  IND: "Iterative Independent Deep-focus",
  INW: "Iterative Independent Wide-scan",
  ICD: "Iterative Collaborative Deep-focus",
  ICW: "Iterative Collaborative Wide-scan",
});
