// ===============================
// 1) DOM references
// ===============================
const actions = document.getElementById("resourceActions");
const resourceNameContainer = document.getElementById("resourceNameContainer");
const resourceDescriptionContainer = document.getElementById("resourceDescriptionContainer");

const role = "admin"; 
let createButton = null;

// ===============================
// 2) Button & UI Helpers
// ===============================
const BUTTON_BASE_CLASSES = "w-full rounded-2xl px-6 py-3 text-sm font-semibold transition-all duration-200 ease-out";
const BUTTON_ENABLED_CLASSES = "bg-brand-primary text-white hover:bg-brand-dark/80 shadow-soft";

function addButton({ label, type = "button", value, classes = "" }) {
  const btn = document.createElement("button");
  btn.type = type;
  btn.textContent = label;
  btn.name = "action";
  if (value) btn.value = value;
  btn.className = `${BUTTON_BASE_CLASSES} ${classes}`.trim();
  actions.appendChild(btn);
  return btn;
}

function setButtonEnabled(btn, enabled) {
  if (!btn) return;
  btn.disabled = !enabled;
  btn.classList.toggle("cursor-not-allowed", !enabled);
  btn.classList.toggle("opacity-50", !enabled);
}

// ===============================
// 3) Validation Logic
// ===============================
function isValid(value) {
  const trimmed = value.trim();
  const allowedPattern = /^[a-zA-Z0-9äöåÄÖÅ ]+$/;
  return trimmed.length >= 5 && trimmed.length <= 30 && allowedPattern.test(trimmed);
}

function globalValidationCheck() {
  const nameInput = document.getElementById("resourceName");
  const descInput = document.getElementById("resourceDescription");
  
  const nameOk = nameInput && isValid(nameInput.value);
  const descOk = descInput && isValid(descInput.value);

  setButtonEnabled(createButton, nameOk && descOk);
}

function setInputVisualState(input, state) {
  input.classList.remove("border-green-500", "bg-green-100", "border-red-500", "bg-red-100");
  if (state === "valid") {
    input.classList.add("border-green-500", "bg-green-100");
  } else if (state === "invalid") {
    input.classList.add("border-red-500", "bg-red-100");
  }
}

// ===============================
// 4) Input Creation
// ===============================
function createInput(id, placeholder, container) {
  const input = document.createElement("input");
  input.id = id;
  input.name = id;
  input.type = "text";
  input.placeholder = placeholder;
  input.className = "mt-2 w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm outline-none transition-all duration-200";
  
  input.addEventListener("input", () => {
    if (input.value.trim() === "") {
      setInputVisualState(input, "neutral");
    } else {
      setInputVisualState(input, isValid(input.value) ? "valid" : "invalid");
    }
    globalValidationCheck();
  });

  container.appendChild(input);
  return input;
}

// ===============================
// 5) Initialization
// ===============================
function init() {
  // Create Buttons
  createButton = addButton({ label: "Create", type: "submit", value: "create", classes: BUTTON_ENABLED_CLASSES });
  setButtonEnabled(createButton, false);

  // Create Inputs
  createInput("resourceName", "e.g., Meeting Room A", resourceNameContainer);
  createInput("resourceDescription", "e.g., Projector and 10 seats", resourceDescriptionContainer);
  
  globalValidationCheck();
}

init();
