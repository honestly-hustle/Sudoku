import { getGameBoard } from "./createNewGame.js";
import { getSelectedTile, isGameOverState } from "./gameFunction.js";

let hintsUsed = 0;
const MAX_HINTS = 3;

export const resetHints = () => {
  hintsUsed = 0;
  updateHintUI();
};

const updateHintUI = () => {
  const btn = document.querySelector(".hint-btn");
  btn.textContent = `Hint (${MAX_HINTS - hintsUsed})`;
  btn.disabled = hintsUsed >= MAX_HINTS;
};

export const useHint = () => {
  if (isGameOverState() || hintsUsed >= MAX_HINTS) return;

  const tile = getSelectedTile();
  if (!tile || tile.classList.contains("fixed")) return;

  const solution = getGameBoard();
  const [r, c] = tile.id.split("-").map(n => n - 1);

  tile.textContent = solution[r][c];
  tile.classList.add("fixed", "hint");
  tile.removeAttribute("data-mistake");

  hintsUsed++;
  updateHintUI();
};
