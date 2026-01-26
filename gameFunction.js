import { getGameBoard } from "./createNewGame.js";
import { checkIfWon } from "./checkWin.js";
import { getUserBoard, setUserBoard } from "./localStorage.js";

/* ===== STATE ===== */
let selectedTile = null;
let solution = null; // frozen solution
let mistakes = 0;

const MAX_MISTAKES = 3;
const mistakesEl = document.getElementById("mistakes");

/* ===== INIT ===== */
export const initGameFunction = () => {
  // 🔒 Freeze solution ONCE per game
  solution = JSON.parse(JSON.stringify(getGameBoard()));
  mistakes = 0;
  updateMistakesUI();

  // clear per-cell mistake flags
  document.querySelectorAll(".game-board-tile").forEach((t) => {
    t.removeAttribute("data-mistake");
  });
};

/* ===== UI HELPERS ===== */
const updateMistakesUI = () => {
  if (mistakesEl) {
    mistakesEl.textContent = `Mistakes: ${mistakes} / ${MAX_MISTAKES}`;
  }
};

const lockBoard = () => {
  document.querySelectorAll(".game-board-tile").forEach((tile) => {
    tile.classList.add("user-input-correct-ans");
  });
};

const clearAllHighlights = () => {
  document.querySelectorAll(".tile").forEach((tile) => {
    tile.classList.remove(
      "active",
      "highlight",
      "same-number",
      "wrong-ans",
      "wrong-active-ans",
    );
  });
};

const highlightRowColBox = (row, col) => {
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
  });
};

const highlightSameNumber = (value) => {
  if (!value) return;
  document.querySelectorAll(".game-board-tile").forEach((tile) => {
    if (tile.textContent === value) tile.classList.add("same-number");
  });
};

/* ===== TILE CLICK ===== */
export const gameTileClicked = (id) => {
  const tile = document.getElementById(id);

  const deleteBtn = document.querySelector(".delete-btn");
  if (deleteBtn) {
    deleteBtn.disabled = tile.classList.contains("fixed");
  }

  if (!tile) return;

  if (
    tile.classList.contains("fixed") ||
    tile.classList.contains("hint") ||
    tile.classList.contains("user-input-correct-ans")
  )
    return;

  clearAllHighlights();
  tile.classList.add("active");
  selectedTile = tile;

  const [r, c] = id.split("-").map((n) => n - 1);
  highlightRowColBox(r, c);
  highlightSameNumber(tile.textContent);
};

/* ===== NUMBER CLICK (FINAL, BULLETPROOF) ===== */
export const numberTileClicked = (num) => {
  if (!selectedTile || !solution) return;
  console.log(selectedTile);
  console.log(solution);

  const value = Number(num);
  const [r, c] = selectedTile.id.split("-").map((n) => n - 1);

  // remove error visuals first
  selectedTile.classList.remove("wrong-ans", "wrong-active-ans");

  // ✅ CORRECT — EXIT BEFORE ANY MISTAKE LOGIC
  if (solution[r][c] === value) {
    selectedTile.textContent = value;
    selectedTile.classList.remove("active");
    selectedTile.classList.add("user-input-correct-ans");
    selectedTile.removeAttribute("data-mistake"); // clear history

    selectedTile = null;
    checkIfWon();
    return;
  }

  console.log("HELLLOOOO WORLLDDDDDD");

  // ❌ WRONG — ONLY PLACE mistakes can increment
  selectedTile.textContent = value;
  selectedTile.classList.add("wrong-ans", "wrong-active-ans");

  if (!selectedTile.dataset.mistake) {
    selectedTile.dataset.mistake = "true";
    mistakes++;
    updateMistakesUI();
  }

  if (mistakes >= MAX_MISTAKES) {
    alert("Game Over — too many mistakes");
    lockBoard();
  }
};

/* ===== HINT ===== */
export const giveHint = () => {
  if (!solution) return;
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      const tile = document.getElementById(`${i + 1}-${j + 1}`);
      if (
        tile &&
        tile.textContent === "" &&
        !tile.classList.contains("fixed")
      ) {
        tile.textContent = solution[i][j];
        tile.classList.add("hint", "fixed");
        return;
      }
    }
  }
};

/* ===== RESET ===== */
export const resetMistakes = () => {
  mistakes = 0;
  updateMistakesUI();
  document
    .querySelectorAll(".game-board-tile")
    .forEach((t) => t.removeAttribute("data-mistake"));
};

export const clearSelectedCell = () => {
  if (!selectedTile) return;
  if (selectedTile.classList.contains("fixed")) return;

  const [r, c] = selectedTile.id.split("-").map((n) => n - 1);
  const userBoard = getUserBoard();

  selectedTile.textContent = "";
  selectedTile.classList.remove("wrong-ans", "wrong-active-ans");

  userBoard[r][c] = 0;
  setUserBoard(userBoard);
};

export const getSelectedTile = () => selectedTile;
