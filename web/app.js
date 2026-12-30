const topics = [
  { name: "Algebra", level: "Middle and high school", detail: "Practice equations, functions, and problem-solving strategies." },
  { name: "Writing", level: "All levels", detail: "Work on clear paragraphs, essays, grammar, and revision." },
  { name: "Biology", level: "High school", detail: "Review cells, genetics, ecosystems, and core concepts." },
  { name: "Spanish", level: "Beginner to intermediate", detail: "Build vocabulary, grammar, and conversational confidence." },
  { name: "Chemistry", level: "High school", detail: "Explore foundational concepts and guided practice problems." },
  { name: "Study skills", level: "All levels", detail: "Try planning, note-taking, and test-preparation strategies." }
];
const list = document.querySelector("#topic-list");
const search = document.querySelector("#search");
const select = document.querySelector("#topic");
const empty = document.querySelector("#empty-state");
const resultCount = document.querySelector("#result-count");
function renderTopics(query = "") {
  const normalized = query.trim().toLowerCase();
  const matches = topics.filter(topic => `${topic.name} ${topic.level} ${topic.detail}`.toLowerCase().includes(normalized));
  list.replaceChildren();
  matches.forEach(topic => {
    const card = document.createElement("article"); card.className = "topic-card";
    const title = document.createElement("h3"); title.textContent = topic.name;
    const level = document.createElement("p"); level.className = "tag"; level.textContent = topic.level;
    const detail = document.createElement("p"); detail.textContent = topic.detail;
    card.append(title, level, detail); list.append(card);
  });
  empty.hidden = matches.length !== 0;
  resultCount.textContent = `${matches.length} of ${topics.length} topics shown`;
}
topics.forEach(topic => { const option = document.createElement("option"); option.value = topic.name; option.textContent = topic.name; select.append(option); });
search.addEventListener("input", event => renderTopics(event.target.value));
document.querySelector("#interest-form").addEventListener("submit", event => {
  event.preventDefault(); const data = new FormData(event.currentTarget);
  document.querySelector("#form-message").textContent = `Demo preview: ${data.get("role")} selected for ${data.get("topic")}. Nothing was sent or saved.`;
});
renderTopics();