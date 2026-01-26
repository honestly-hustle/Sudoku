import createNewGame from "./createNewGame.js";
import {
  initGameFunction,
  resetMistakes,
  getSelectedTile,
  gameTileClicked,
  numberTileClicked,
  clearSelectedCell,
  isGameOverState
} from "./gameFunction.js";
import { resetTimer, startTimer } from "./timer.js";
import { useHint, resetHints } from "./hintManager.js";

const addEventListeners = () => {
  document.querySelectorAll(".new-game-btn").forEach(btn => {
    btn.onclick = () => {
      createNewGame();
      resetMistakes();
      resetTimer();
      startTimer();
    };
  });

  document.querySelectorAll(".restart-same-game").forEach(btn => {
    btn.onclick = () => {
      createNewGame();
      resetMistakes();
      resetTimer();
      startTimer();
    };
  });

  document.querySelector(".numbers").onclick = e => {
    if (isGameOverState()) return;
    if (e.target.classList.contains("numbers-tile")) {
      numberTileClicked(Number(e.target.innerText));
    }
  };

  document.querySelector(".board").onclick = e => {
    if (isGameOverState()) return;
    if (e.target.classList.contains("game-board-tile")) {
      gameTileClicked(e.target.id);
    }
  };

  document.querySelector(".hint-btn").onclick = useHint;
  document.querySelector(".delete-btn").onclick = clearSelectedCell;

  document.addEventListener("keydown", e => {
    if (isGameOverState()) return;

    const tile = getSelectedTile();
    if (!tile) return;

    if (e.key >= "1" && e.key <= "9") numberTileClicked(e.key);
    if (["Backspace", "Delete", "0"].includes(e.key)) clearSelectedCell();
  });
};

export default addEventListeners;
