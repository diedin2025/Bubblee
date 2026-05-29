import { invoke } from "@tauri-apps/api/core";
import { emit } from "@tauri-apps/api/event";
import { getCurrentWindow, LogicalPosition } from "@tauri-apps/api/window";
import "./styles.css";

const STORAGE_KEY = "bubblee:v1";
const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const appWindow = getCurrentWindow();
const bubble = document.querySelector("#bubble");
const dragHandle = document.querySelector("#bubble-drag-handle");
const textarea = document.querySelector("#bubble-text");
const doneButton = document.querySelector("#done-button");
const closeButton = document.querySelector("#close-button");

function loadThoughts() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveThoughts(thoughts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(thoughts));
}

function getThought() {
  return loadThoughts().find((thought) => thought.id === id);
}

function updateThought(patch) {
  const thoughts = loadThoughts();
  const thought = thoughts.find((item) => item.id === id);

  if (!thought) {
    return null;
  }

  Object.assign(thought, patch, { updatedAt: Date.now() });
  saveThoughts(thoughts);
  emit("thought-updated", thought);
  return thought;
}

async function persistPosition() {
  const position = await appWindow.outerPosition();
  updateThought({ x: position.x, y: position.y });
}

const thought = getThought();

if (!thought) {
  await appWindow.close();
} else {
  bubble.classList.add(thought.color);
  textarea.value = thought.text;
  await appWindow.setPosition(new LogicalPosition(thought.x, thought.y));
}

let typingTimer;
textarea.addEventListener("input", () => {
  window.clearTimeout(typingTimer);
  typingTimer = window.setTimeout(() => {
    updateThought({ text: textarea.value.trim() || "Untitled thought" });
  }, 250);
});

dragHandle.addEventListener("pointerdown", async (event) => {
  if (event.button !== 0) return;
  await appWindow.startDragging();
  await persistPosition();
});

bubble.addEventListener("pointerup", persistPosition);

doneButton.addEventListener("click", async () => {
  const thoughts = loadThoughts().filter((item) => item.id !== id);
  saveThoughts(thoughts);
  await emit("thought-removed", { id });
  await appWindow.close();
});

closeButton.addEventListener("click", async () => {
  await persistPosition();
  await appWindow.close();
});

window.addEventListener("beforeunload", persistPosition);

await invoke("bubble_ready", { id });
