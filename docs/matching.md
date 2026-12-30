# Matching prototype

MeritLearning includes a small, explainable matching module for demonstrating how tutoring suggestions could work.

## Inputs

A learner and tutor each provide arrays of topic names and availability labels. The prototype compares these values case-insensitively.

## Scoring

- Topic overlap contributes up to 70 points.
- Availability overlap contributes up to 30 points.
- Tutors with no shared topic are excluded from ranked results.
- Equal scores are ordered alphabetically by tutor name for predictable output.

The returned explanation lists the shared topics and availability labels. This is a transparent demo heuristic, not a validated measure of teaching quality or student compatibility.

## Example

```js
import { rankTutors } from "../src/matching.js";

const learner = { topics: ["Algebra"], availability: ["Tuesday"] };
const tutors = [
  { name: "Sample Tutor", topics: ["Algebra", "Biology"], availability: ["Tuesday"] }
];

console.log(rankTutors(learner, tutors));
```

## Privacy and safety

Use fictional sample profiles only. Do not collect or commit real student information. Before using this logic with real people, the project needs a privacy review, consent process, safeguarding policies, and a secure service design. Matching results should be reviewed by a responsible human and must not be used to make high-stakes decisions.
