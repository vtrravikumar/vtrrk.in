# Personality Explorer — Assessment & Scoring Specification

**Status:** M1 — assessment foundation  
**Product:** Personality Explorer by VTRRK  
**Route:** `/tools/personality-explorer/`  
**Implementation:** Client-side; no account, database, or AI API required

## 1. Product intent

Create an approachable self-reflection experience that helps a visitor explore:
1. A four-letter result inspired by the familiar 16-type preference framework.
2. A separate VTRRK behavioural-style profile that adds nuance beyond the four letters.
3. A clear, readable report and shareable result card that invites others to take their own assessment.

This is an educational and reflective tool, not a clinical, diagnostic, employment-selection, or validated psychometric instrument.

## 2. Framework and naming boundaries

The four preference pairs used as the conceptual foundation are:

| Pair | What it explores | Result letters |
|---|---|---|
| Extraversion / Introversion | Preferred focus and source of energy | E / I |
| Sensing / Intuition | Preferred way of noticing and interpreting information | S / N |
| Thinking / Feeling | Preferred considerations when making decisions | T / F |
| Judging / Perceiving | Preferred approach to structure, closure, and openness | J / P |

The combinations produce 16 possible four-letter profiles. The questionnaire items, scoring, descriptions, subtype labels, artwork, and report are original VTRRK work. Do not copy official MBTI assessment questions, Step II facet wording, proprietary descriptions, or graphics.

Use wording such as **“16-type personality framework”** and **“MBTI-inspired”** in explanatory copy. Do not call this an official MBTI assessment, imply endorsement, or suggest equivalence to the licensed instrument. Include a visible disclaimer: “This is an independent self-reflection tool by VTRRK. It is not the official MBTI assessment and is not affiliated with or endorsed by The Myers-Briggs Company.”

The official framework describes preferences, not abilities or worth. Avoid “better”, “worse”, “normal”, or “abnormal” labels and avoid treating a preference as an absolute limit.

## 3. Questionnaire structure

Total: **38 original statements**, answered on a five-point agreement scale.

### Part A — Four-letter preference estimate (32 items)

- 8 items per preference pair.
- For each pair, write four items keyed toward each pole.
- Balance positively and negatively keyed statements; avoid obvious “good person” answers.
- Use plain language, one idea per item, and everyday situations.
- Ask about the respondent's usual preference, not what they believe they should do.
- Avoid stereotypes, culturally narrow situations, and assumptions about occupation, family, gender, age, or education.
- Mix item order so that the two poles are not presented as obvious blocks.
- Do not reuse official MBTI / Step II item wording.

Dimensions and coverage:

| Dimension | Coverage guidance |
|---|---|
| E / I | Social engagement, thinking aloud versus reflecting, preferred interaction context, recovery after activity |
| S / N | Attention to concrete detail versus patterns, practical evidence versus possibilities, present specifics versus future connections |
| T / F | Impersonal consistency versus people impact, principles versus values, analytical distance versus relational context |
| J / P | Preference for plans and closure versus flexibility and options, preparation versus adapting, structured versus emergent work |

### Part B — VTRRK behavioural style (6 items)

This is an original, exploratory layer, not an official MBTI subtype or a validated extension of the MBTI model. It must be labelled **“VTRRK behavioural style”** or **“exploratory subtype”**.

Use three independent two-item scales. Each scale has one item keyed toward each pole.

| Scale | Pole A | Pole B | What it explores |
|---|---|---|---|
| Working rhythm | Deliberate | Iterative | Whether someone prefers to think and prepare before acting or learn by trying and adjusting |
| Collaboration | Independent | Collaborative | Whether someone prefers owning a task alone or thinking and building with others |
| Attention style | Deep-focus | Wide-scan | Whether someone prefers sustained depth on fewer things or sampling connections across several things |

Do not describe these scales as cognitive functions, MBTI Step II facets, or clinically meaningful traits. Report them as tendencies and explain that context can change behaviour.

The three binary style scales create eight possible descriptive combinations. Use neutral, positive, non-ranking labels. The label is a memorable summary, not a separate personality type and not a claim of rarity.

## 4. Response scale

Use the same five-point scale for all 38 statements:

1. Strongly disagree
2. Somewhat disagree
3. It depends / neither
4. Somewhat agree
5. Strongly agree

Show the full labels at least in the first question and provide accessible labels for every control. Users should answer based on what is generally true of them, not a single unusual day.

All questions are required for a complete result. Provide progress, back navigation, and a clear option to restart. Do not store answers remotely. If local persistence is added, make it optional and disclose it.

## 5. Deterministic scoring

### 5.1 Four-letter dimensions

Each item has a signed key:
- `+1`: agreement supports the first-listed pole (E, N, T, J).
- `-1`: agreement supports the second-listed pole (I, S, F, P).

For a response from 1 to 5, calculate:

`contribution = (response - 3) × key`

Sum the 8 contributions for a dimension. The possible range is -16 to +16.

Convert to a first-pole preference score:

`score = ((sum + 16) / 32) × 100`

Interpretation:
- Score above 50: first-listed letter.
- Score below 50: second-listed letter.
- Score exactly 50: balanced result; use the questionnaire's tie-handling rule below.

Tie handling:
- Do not arbitrarily assign a strong preference.
- For the four-letter code, use the first-listed letter as a deterministic display tie-break when the raw total is exactly zero, but always mark that dimension “balanced” and explain that the result is not a strong preference.
- Always display the percentage and label a score from 45 through 55 as **“close preference”**.
- Scores from 56–69 or 31–44 are **“moderate preference”**.
- Scores 70 or higher or 30 or lower are **“clearer preference”**.

Percentages describe the direction and strength of answers in this questionnaire. They are not population percentiles, probabilities, or scientifically calibrated measurements.

### 5.2 Behavioural-style scales

For each two-item scale:
- One item is keyed toward Pole A and one toward Pole B.
- Apply the same signed-contribution approach.
- Convert the sum to a 0–100 Pole A score using the same formula, with the two-item theoretical range (-4 to +4): `((sum + 4) / 8) × 100`.
- A score above 50 selects Pole A; below 50 selects Pole B.
- Exactly 50 is reported as “balanced”; for the descriptive combination only, use Pole A as the deterministic tie-break and retain the balanced marker.
- Use “leans toward”, not “is”, in the narrative.

The three scale outcomes create eight combinations. Keep the eight names in a single data definition so the report, share text, and result card always agree. Do not use rarity percentages or rankings.

## 6. Result presentation

The result must contain:

1. Four-letter profile and a short, original archetype title.
2. Four dimension scores with both poles visible.
3. Preference strength labels, especially close/balanced results.
4. VTRRK behavioural-style combination and its three component scales.
5. Strengths framed as possible tendencies, not guaranteed abilities.
6. Potential blind spots framed constructively.
7. Communication and collaboration suggestions.
8. Reflection prompts and practical growth suggestions.
9. A concise note that people are more complex than four letters and behaviour changes with context.

Avoid unsupported claims about career suitability, mental health, relationship compatibility, intelligence, or destiny. If career or relationship examples are eventually added, frame them as reflection prompts, never prescriptions.

## 7. Sharing and privacy

Sharing is a first-release feature:
- **Share on X** opens an editable result summary and invitation link. Where the browser supports file sharing, use the native share sheet to include the illustrated PNG; otherwise the user can download and attach the image manually.
- **Share on WhatsApp** uses the native share sheet to send the illustrated PNG with the invitation and assessment link where supported; otherwise it opens the standard WhatsApp share URL with text and link.
- **Copy result link** copies the canonical tool URL, not answers or a unique personal-result URL.
- **Download result card** creates a locally rendered PNG containing the matching personality illustration, profile, scores, behavioural style and assessment link.
- Sharing must be user-initiated. Never auto-post.
- Do not include raw answers, detailed scores, name, email, or other personal data in a share URL.
- Include campaign tags only on the public tool link if useful for aggregate traffic measurement; do not encode the person's result in analytics identifiers.

Suggested X copy pattern:

> I discovered my personality profile: [TYPE] — [ARCHETYPE], with a [STYLE NAME] behavioural style. Curious what yours is? Take the assessment: https://vtrrk.in/tools/personality-explorer/ #PersonalityExplorer

The generated post must remain editable in X's composer. Keep it concise and avoid claiming the result is a diagnosis or official MBTI result.

## 8. UX, accessibility, and visual direction

- Match the existing vtrrk.in editorial design system and `BaseLayout`.
- Mobile-first, responsive, keyboard accessible.
- One question per screen or a similarly calm, uncluttered presentation.
- Visible progress such as “Question 12 of 38”.
- Use semantic fieldsets, legends, labels, focus states, and live announcements for progress/results.
- Respect reduced-motion preferences.
- Avoid countdown timers, forced registration, pop-ups, and manipulative urgency.
- Provide a clear intro explaining expected time and the self-reflection disclaimer before starting.
- Results should be readable without relying on colour alone.
- Result-card artwork should use original visual design and legible text.

## 9. Technical constraints

- Astro page under `src/pages/tools/personality-explorer.astro`.
- Scoring and result mapping in a pure JavaScript module under `src/utils/`.
- Unit tests using Node's built-in test runner under `tests/`.
- No backend, database, authentication, external AI call, or third-party analytics dependency for the initial release.
- Keep question content and scoring keys in structured data separate from UI rendering.
- Add a dedicated entry to `src/pages/tools/index.astro`.
- Use the existing site layout and established sharing patterns where appropriate.

## 10. Acceptance criteria

- Exactly 38 original questions: 32 core + 6 behavioural-style.
- Each core dimension has 8 items, evenly keyed four per pole.
- Each behavioural scale has two items, evenly keyed one per pole.
- All response combinations score deterministically, including ties and boundary values.
- All 16 four-letter combinations and all eight behavioural-style combinations map to a result.
- No result is described as rare or scientifically validated.
- User can complete, review, go back, restart, and view results on mobile and desktop.
- X and WhatsApp sharing open editable share flows with an invitation link.
- Copy-link and PNG export work without uploading assessment answers.
- Tests cover scoring, reverse-keyed items, balanced preferences, ties, missing answers, invalid values, and all result mappings.
- Production build and full test suite pass before a pull request is merged.

## 11. Reference material

These sources describe the public four-preference framework and explain that the official Step II instrument adds facets. They are references for conceptual understanding only; do not reproduce their proprietary assessment items or descriptions.

- [The Myers-Briggs Company — MBTI Facts](https://www.themyersbriggs.com/en-us/support/mbti-facts)
- [Myers & Briggs Foundation — The Myers-Briggs Framework](https://www.myersbriggs.org/my-mbti-personality-type/myers-briggs-overview/)
- [The Myers-Briggs Company — Step II Manual Supplement](https://www.themyersbriggs.com/-/media/Myers-Briggs/Files/Resources-Hub-Files/Practitioner-Resources/MBTI_StepII_Man_Supp.pdf)

---

**Important:** This specification defines a lightweight, original self-reflection questionnaire. It does not establish psychometric reliability or validity. If the tool later gains substantial use, review the items with qualified assessment expertise and evaluate response data responsibly before making stronger measurement claims.
