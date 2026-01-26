import { getGameBoard } from "./createNewGame.js";
import { getSelectedTile } from "./gameFunction.js";

let hintsUsed = 0;
const MAX_HINTS = 3;

export const resetHints = () => {
  hintsUsed = 0;
  updateHintUI();
};

const updateHintUI = () => {
  const btn = document.querySelector(".hint-btn");
  if (!btn) return;

  btn.textContent = `Hint (${MAX_HINTS - hintsUsed})`;
  btn.disabled = hintsUsed >= MAX_HINTS;
};

export const useHint = () => {
  if (hintsUsed >= MAX_HINTS) return;

  const tile = getSelectedTile();
  if (!tile) {
    alert("Select a cell first");
    return;
  }

  if (
    tile.classList.contains("fixed") ||
    tile.classList.contains("hint") ||
    tile.classList.contains("user-input-correct-ans")
  )
    return;

  const solution = getGameBoard();
  const [r, c] = tile.id.split("-").map((n) => n - 1);
  tile.classList.remove("wrong-ans", "wrong-active-ans");
  tile.textContent = solution[r][c];

  // remove selection + highlight state
  tile.classList.remove("active", "wrong-ans", "wrong-active-ans");

  document.querySelectorAll(".tile").forEach((t) => {
    t.classList.remove("highlight", "same-number");
  });

  // apply hint styling
  tile.classList.add("fixed", "hint");

  hintsUsed++;
  updateHintUI();
};
