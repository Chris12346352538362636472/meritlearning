import test from "node:test";
import assert from "node:assert/strict";
import { rankTutors, scoreTutorMatch } from "../src/matching.js";

test("scores topic and availability overlap", () => {
  const result = scoreTutorMatch(
    { topics: ["Algebra", "Writing"], availability: ["Tuesday", "Thursday"] },
    { topics: ["algebra"], availability: ["Thursday"] }
  );
  assert.equal(result.score, 50);
  assert.deepEqual(result.sharedTopics, ["algebra"]);
  assert.deepEqual(result.sharedTimes, ["thursday"]);
});

test("returns zero for no overlap", () => {
  const result = scoreTutorMatch({ topics: ["Biology"], availability: ["Monday"] }, { topics: ["History"], availability: ["Friday"] });
  assert.equal(result.score, 0);
  assert.deepEqual(result.sharedTopics, []);
});

test("handles empty profiles without throwing", () => {
  assert.equal(scoreTutorMatch({}, {}).score, 0);
});

test("ranks tutors by score and excludes tutors without shared topics", () => {
  const learner = { topics: ["Algebra"], availability: ["Tuesday"] };
  const tutors = [
    { name: "Casey", topics: ["Algebra"], availability: ["Tuesday"] },
    { name: "Jordan", topics: ["Algebra"], availability: [] },
    { name: "Taylor", topics: ["History"], availability: ["Tuesday"] }
  ];
  const results = rankTutors(learner, tutors);
  assert.deepEqual(results.map(result => result.tutor.name), ["Casey", "Jordan"]);
  assert.equal(results[0].match.score, 100);
});
