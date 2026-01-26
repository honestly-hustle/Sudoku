import { NUM_ROWS } from "./constants.js";
import { getGameBoard } from "./createNewGame.js";
import { getUserBoard } from "./localStorage.js";
import { stopTimer } from "./timer.js";

export const checkIfWon = () => {
  const solution = getGameBoard();
  const userBoard = getUserBoard();
  if (!solution || !userBoard) return false;

  for (let i = 0; i < NUM_ROWS; i++) {
    for (let j = 0; j < NUM_ROWS; j++) {
      if (userBoard[i][j] !== solution[i][j]) return false;
    }
  }

  stopTimer();

  document.querySelectorAll(".game-board-tile").forEach(tile =>
    tile.classList.add("user-input-correct-ans")
  );

  const overlay = document.querySelector(".game-done");
  if (overlay) overlay.style.display = "flex";

  return true;
};
