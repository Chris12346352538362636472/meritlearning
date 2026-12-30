/**
 * Explainable matching for fictional peer-tutoring demo profiles.
 * This module is a prototype only; it does not process real student data.
 */

const normalize = value => String(value ?? "").trim().toLowerCase();

/**
 * Score a tutor for a learner based on shared topics and compatible availability.
 * Returns a score from 0 to 100 and a human-readable explanation.
 * @param {{topics?: string[], availability?: string[]}} learner
 * @param {{topics?: string[], availability?: string[]}} tutor
 */
export function scoreTutorMatch(learner, tutor) {
  const learnerTopics = new Set((learner.topics ?? []).map(normalize).filter(Boolean));
  const tutorTopics = new Set((tutor.topics ?? []).map(normalize).filter(Boolean));
  const learnerTimes = new Set((learner.availability ?? []).map(normalize).filter(Boolean));
  const tutorTimes = new Set((tutor.availability ?? []).map(normalize).filter(Boolean));

  const sharedTopics = [...learnerTopics].filter(topic => tutorTopics.has(topic));
  const sharedTimes = [...learnerTimes].filter(time => tutorTimes.has(time));
  const topicScore = learnerTopics.size ? Math.round((sharedTopics.length / learnerTopics.size) * 70) : 0;
  const availabilityScore = learnerTimes.size ? Math.round((sharedTimes.length / learnerTimes.size) * 30) : 0;
  const score = Math.min(100, topicScore + availabilityScore);

  const reasons = [];
  if (sharedTopics.length) reasons.push(`Topic match: ${sharedTopics.join(", ")}`);
  if (sharedTimes.length) reasons.push(`Availability match: ${sharedTimes.join(", ")}`);
  if (!reasons.length) reasons.push("No shared topics or availability found");

  return { score, sharedTopics, sharedTimes, reasons };
}

/** Return tutors with at least one shared topic, sorted by score then name. */
export function rankTutors(learner, tutors, { minimumScore = 1 } = {}) {
  return tutors
    .map(tutor => ({ tutor, match: scoreTutorMatch(learner, tutor) }))
    .filter(result => result.match.score >= minimumScore && result.match.sharedTopics.length > 0)
    .sort((a, b) => b.match.score - a.match.score || String(a.tutor.name ?? "").localeCompare(String(b.tutor.name ?? "")));
}
