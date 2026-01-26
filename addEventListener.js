import createNewGame from "./createNewGame.js";
import {
  initGameFunction,
  resetMistakes,
  getSelectedTile,
  gameTileClicked,
  numberTileClicked,
  clearSelectedCell,
} from "./gameFunction.js";
import { resetTimer, startTimer } from "./timer.js";
import { getGameFromLocalStorage, getUserBoard } from "./localStorage.js";
import { useHint, resetHints } from "./hintManager.js";

const addEventListeners = () => {
  const newGameBtns = document.querySelectorAll(".new-game-btn");
  const restartBtns = document.querySelectorAll(".restart-same-game");
  const numberBoard = document.querySelector(".numbers");
  const sudokuBoard = document.querySelector(".board");
  const hintBtn = document.querySelector(".hint-btn");
  const deleteBtn = document.querySelector(".delete-btn");

  newGameBtns.forEach((btn) => {
    btn.onclick = () => {
      createNewGame(true);
      initGameFunction();
      resetTimer();
      startTimer();
      initGameFunction();
      resetMistakes();
    };
  });

  restartBtns.forEach((btn) => {
    btn.onclick = () => {
      const saved = getGameFromLocalStorage();
      const userBoard = getUserBoard();
      if (!saved || !userBoard) return;

      const { emptyGameBoard } = saved;

      for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 9; j++) {
          const tile = document.getElementById(`${i + 1}-${j + 1}`);
          tile.className = "tile game-board-tile";

          // fixed cells (original puzzle)
          if (emptyGameBoard[i][j] !== 0) {
            tile.textContent = emptyGameBoard[i][j];
            tile.classList.add("fixed");
          }
          // user-entered cells (cleared on restart)
          else {
            tile.textContent = "";
          }

          if ((i + 1) % 3 === 0) tile.classList.add("game-bottom-tile");
          if ((j + 1) % 3 === 0) tile.classList.add("game-right-tile");
        }
      }

      resetMistakes();
      initGameFunction(); // re-freezes solution
      resetTimer();
      startTimer();
      resetHints();
    };
  });

  numberBoard.onclick = (e) => {
    if (e.target.classList.contains("numbers-tile")) {
      numberTileClicked(Number(e.target.innerText));
    }
  };

  sudokuBoard.onclick = (e) => {
    console.log("TILE CLICKED");
    console.log(e);
    if (e.target.classList.contains("game-board-tile")) {
      gameTileClicked(e.target.id);
    }
  };

  if (hintBtn) hintBtn.onclick = useHint;

  document.addEventListener("keydown", (e) => {
    const tile = getSelectedTile();
    if (!tile) return;

    // ----- ARROW NAVIGATION -----
    switch (e.key) {
      case "ArrowUp":
        e.preventDefault();
        moveSelectionSkippingDisabled(tile, -1, 0);
        return;

      case "ArrowDown":
        e.preventDefault();
        moveSelectionSkippingDisabled(tile, 1, 0);
        return;

      case "ArrowLeft":
        e.preventDefault();
        moveSelectionSkippingDisabled(tile, 0, -1);
        return;

      case "ArrowRight":
        e.preventDefault();
        moveSelectionSkippingDisabled(tile, 0, 1);
        return;
    }

    // ignore input on fixed / hint cells
    if (tile.classList.contains("fixed")) return;

    const key = e.key;

    // ----- NUMBER INPUT -----
    if (key >= "1" && key <= "9") {
      numberTileClicked(Number(key));
      return;
    }

    // ----- DELETE / CLEAR -----
    if (key === "Backspace" || key === "Delete" || key === "0") {
      clearSelectedCell();
      return;
    }
  });

  if (deleteBtn) {
    deleteBtn.onclick = () => {
      clearSelectedCell();
    };
  }
};

const moveSelectionSkippingDisabled = (startTile, dr, dc) => {
  if (!startTile) return;

  let [r, c] = startTile.id.split("-").map((n) => n - 1);

  let nr = r + dr;
  let nc = c + dc;

  while (nr >= 0 && nr < 9 && nc >= 0 && nc < 9) {
    const candidate = document.getElementById(`${nr + 1}-${nc + 1}`);

    if (
      candidate &&
      !candidate.classList.contains("fixed") &&
      !candidate.classList.contains("hint")
    ) {
      candidate.click(); // reuse existing selection logic
      return;
    }

    nr += dr;
    nc += dc;
  }
};

export default addEventListeners;
