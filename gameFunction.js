import { getGameBoard } from "./createNewGame.js";
import { checkIfWon } from "./checkWin.js";
import { setUserBoard } from "./localStorage.js";

/* ===== STATE ===== */
let selectedTile = null;
let solution = null;
let mistakes = 0;

const MAX_MISTAKES = 3;
const mistakesEl = document.getElementById("mistakes");

/* ===== INIT ===== */
export const initGameFunction = () => {
  solution = JSON.parse(JSON.stringify(getGameBoard()));
  mistakes = 0;
  updateMistakesUI();
  syncUserBoardFromDOM();
};

/* ===== HELPERS ===== */
const updateMistakesUI = () => {
  if (mistakesEl) {
    mistakesEl.textContent = `Mistakes: ${mistakes} / ${MAX_MISTAKES}`;
  }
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
  const tile = document.getElementById(id);
  if (!tile) return;

  document.querySelectorAll(".tile").forEach((t) =>
    t.classList.remove("active", "highlight", "same-number")
  );

  tile.classList.add("active");
  selectedTile = tile;

  const [r, c] = id.split("-").map((n) => n - 1);
  highlight(r, c, tile.textContent);
};

const highlight = (row, col, value) => {
  document.querySelectorAll(".game-board-tile").forEach((tile) => {
    const [r, c] = tile.id.split("-").map((n) => n - 1);
    if (
      r === row ||
      c === col ||
      (Math.floor(r / 3) === Math.floor(row / 3) &&
        Math.floor(c / 3) === Math.floor(col / 3))
    ) {
      tile.classList.add("highlight");
    }
    if (value && tile.textContent === value) {
      tile.classList.add("same-number");
    }
  });
};

/* ===== NUMBER INPUT ===== */
export const numberTileClicked = (num) => {
  if (!selectedTile || !solution) return;

  if (
    selectedTile.classList.contains("fixed") ||
    selectedTile.classList.contains("hint") ||
    selectedTile.classList.contains("user-input-correct-ans")
  )
    return;

  const value = Number(num);
  const [r, c] = selectedTile.id.split("-").map((n) => n - 1);

  selectedTile.classList.remove("wrong-ans", "wrong-active-ans");

  if (solution[r][c] === value) {
    selectedTile.textContent = value;
    selectedTile.classList.add("user-input-correct-ans");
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
  checkIfWon();
};

/* ===== DELETE ===== */
export const clearSelectedCell = () => {
  if (
    !selectedTile ||
    selectedTile.classList.contains("fixed") ||
    selectedTile.classList.contains("hint") ||
    selectedTile.classList.contains("user-input-correct-ans")
  )
    return;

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
