import { getGameBoard } from "./createNewGame.js";
import { getSelectedTile } from "./gameFunction.js";
import { setUserBoard } from "./localStorage.js";
import { checkIfWon } from "./checkWin.js";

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
  if (!tile) return;

  if (
    tile.classList.contains("fixed") ||
    tile.classList.contains("hint") ||
    tile.classList.contains("user-input-correct-ans")
  )
    return;

  const solution = getGameBoard();
  const [r, c] = tile.id.split("-").map((n) => n - 1);

  tile.textContent = solution[r][c];
  tile.classList.add("fixed", "hint");
  tile.classList.remove("wrong-ans", "wrong-active-ans");

  const board = Array.from({ length: 9 }, (_, i) =>
    Array.from({ length: 9 }, (_, j) => {
      const t = document.getElementById(`${i + 1}-${j + 1}`);
      return t.textContent === "" ? 0 : Number(t.textContent);
    })
  );

  setUserBoard(board);
  hintsUsed++;
  updateHintUI();
  checkIfWon();
};
