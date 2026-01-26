import { getGameBoard } from "./createNewGame.js";
import { checkIfWon } from "./checkWin.js";
import { setUserBoard } from "./localStorage.js";

/* ===== STATE ===== */
let selectedTile = null;
let solution = null;
let mistakes = 0;
let isGameOver = false;

const MAX_MISTAKES = 3;
const mistakesEl = document.getElementById("mistakes");

/* ===== INIT ===== */
export const initGameFunction = () => {
  solution = JSON.parse(JSON.stringify(getGameBoard()));
  mistakes = 0;
  isGameOver = false;
  updateMistakesUI();
  syncUserBoardFromDOM();
};

/* ===== HELPERS ===== */
const updateMistakesUI = () => {
  mistakesEl.textContent = `Mistakes: ${mistakes} / ${MAX_MISTAKES}`;
};

const syncUserBoardFromDOM = () => {
  const board = Array.from({ length: 9 }, (_, i) =>
    Array.from({ length: 9 }, (_, j) => {
      const t = document.getElementById(`${i + 1}-${j + 1}`);
      return t.textContent === "" ? 0 : Number(t.textContent);
    })
  );
  setUserBoard(board);
};

/* ===== TILE CLICK ===== */
export const gameTileClicked = (id) => {
  if (isGameOver) return;

  const tile = document.getElementById(id);
  if (!tile) return;

  document.querySelectorAll(".tile").forEach(t =>
    t.classList.remove("active", "highlight", "same-number")
  );

  selectedTile = tile;
  tile.classList.add("active");

  const [r, c] = id.split("-").map(n => n - 1);

  document.querySelectorAll(".game-board-tile").forEach(t => {
    const [tr, tc] = t.id.split("-").map(n => n - 1);
    if (
      tr === r ||
      tc === c ||
      (Math.floor(tr / 3) === Math.floor(r / 3) &&
        Math.floor(tc / 3) === Math.floor(c / 3))
    ) {
      t.classList.add("highlight");
    }
    if (tile.textContent && t.textContent === tile.textContent) {
      t.classList.add("same-number");
    }
  });
};

/* ===== NUMBER INPUT ===== */
export const numberTileClicked = (num) => {
  if (isGameOver || !selectedTile || !solution) return;

  if (
    selectedTile.classList.contains("fixed") ||
    selectedTile.classList.contains("hint") ||
    selectedTile.classList.contains("user-input-correct-ans")
  ) return;

  const [r, c] = selectedTile.id.split("-").map(n => n - 1);
  const value = Number(num);

  selectedTile.classList.remove("wrong-ans", "wrong-active-ans");

  if (solution[r][c] === value) {
    selectedTile.textContent = value;
    selectedTile.classList.add("user-input-correct-ans");
    selectedTile.removeAttribute("data-mistake");
  } else {
    selectedTile.textContent = value;
    selectedTile.classList.add("wrong-ans", "wrong-active-ans");

    if (!selectedTile.dataset.mistake) {
      selectedTile.dataset.mistake = "true";
      mistakes++;
      updateMistakesUI();
    }
  }

  syncUserBoardFromDOM();

  if (mistakes >= MAX_MISTAKES) {
    isGameOver = true;
    alert("Game Over — too many mistakes");

    document.querySelectorAll(".game-board-tile").forEach(tile =>
      tile.classList.add("user-input-correct-ans")
    );
    return;
  }

  checkIfWon();
};

/* ===== DELETE ===== */
export const clearSelectedCell = () => {
  if (
    isGameOver ||
    !selectedTile ||
    selectedTile.classList.contains("fixed") ||
    selectedTile.classList.contains("hint") ||
    selectedTile.classList.contains("user-input-correct-ans")
  ) return;

  selectedTile.textContent = "";
  selectedTile.classList.remove("wrong-ans", "wrong-active-ans");
  selectedTile.removeAttribute("data-mistake");
  syncUserBoardFromDOM();
};

/* ===== RESET ===== */
export const resetMistakes = () => {
  mistakes = 0;
  updateMistakesUI();
};

export const getSelectedTile = () => selectedTile;
export const isGameOverState = () => isGameOver;
