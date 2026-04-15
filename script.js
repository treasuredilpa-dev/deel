const body = document.body;
const asahiBtn = document.getElementById("vibeAsahi");
const jihoonBtn = document.getElementById("vibeJihoon");

const VIBE_KEY = "vynce-vibe";

function applyVibe(vibe) {
  body.classList.remove("theme-asahi", "theme-jihoon");

  if (vibe === "jihoon") {
    body.classList.add("theme-jihoon");
  } else {
    body.classList.add("theme-asahi");
  }

  asahiBtn.classList.toggle("is-active", vibe !== "jihoon");
  jihoonBtn.classList.toggle("is-active", vibe === "jihoon");
  localStorage.setItem(VIBE_KEY, vibe === "jihoon" ? "jihoon" : "asahi");
}

const savedVibe = localStorage.getItem(VIBE_KEY);
applyVibe(savedVibe === "jihoon" ? "jihoon" : "asahi");

asahiBtn.addEventListener("click", () => applyVibe("asahi"));
jihoonBtn.addEventListener("click", () => applyVibe("jihoon"));
