import { invoke } from "@tauri-apps/api/core";
import { listen } from "@tauri-apps/api/event";
import "./styles.css";

const STORAGE_KEY = "bubblee:v1";
const palette = ["sun", "mint", "sky", "rose", "ink"];

const form = document.querySelector("#thought-form");
const input = document.querySelector("#thought-input");
const colorSelect = document.querySelector("#thought-color");
const list = document.querySelector("#thought-list");
const emptyState = document.querySelector("#empty-state");
const count = document.querySelector("#thought-count");

function loadThoughts() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveThoughts(thoughts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(thoughts));
  renderThoughts(thoughts);
}

function createThought(text, color) {
  const createdAt = Date.now();
  const spread = Math.floor(Math.random() * 120);

  return {
    id: crypto.randomUUID(),
    text,
    color,
    x: 120 + spread,
    y: 160 + spread,
    createdAt,
    updatedAt: createdAt
  };
}

async function floatThought(thought) {
  await invoke("open_bubble", { thought });
}

function removeThought(id) {
  const thoughts = loadThoughts().filter((thought) => thought.id !== id);
  saveThoughts(thoughts);
}

function updateThought(nextThought) {
  const thoughts = loadThoughts().map((thought) =>
    thought.id === nextThought.id ? { ...thought, ...nextThought } : thought
  );
  saveThoughts(thoughts);
}

function renderThoughts(thoughts = loadThoughts()) {
  count.textContent = thoughts.length;
  emptyState.hidden = thoughts.length > 0;
  list.replaceChildren();

  thoughts
    .slice()
    .sort((first, second) => second.updatedAt - first.updatedAt)
    .forEach((thought) => {
      const row = document.createElement("div");
      row.className = `thought-row ${thought.color}`;

      const text = document.createElement("button");
      text.type = "button";
      text.className = "thought-text";
      text.textContent = thought.text;
      text.addEventListener("click", () => floatThought(thought));

      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "icon-button";
      remove.title = "Delete";
      remove.textContent = "×";
      remove.addEventListener("click", () => removeThought(thought.id));

      row.append(text, remove);
      list.append(row);
    });
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) {
    input.focus();
    return;
  }

  const thought = createThought(text, colorSelect.value || palette[0]);
  const thoughts = [thought, ...loadThoughts()];
  saveThoughts(thoughts);
  input.value = "";
  await floatThought(thought);
});

await listen("thought-updated", (event) => {
  updateThought(event.payload);
});

await listen("thought-removed", (event) => {
  removeThought(event.payload.id);
});

renderThoughts();

for (const thought of loadThoughts()) {
  floatThought(thought);
}
