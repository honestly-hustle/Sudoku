import { NUM_ROWS, SQRT_N } from "./constants.js";

export function generateBoard() {
  console.log("generateBoard() CALLED");
  const sudokuBoard = document.querySelector(".board");
  const numberBoard = document.querySelector(".numbers");

  if (!sudokuBoard || !numberBoard) {
    console.error("Board or numbers container not found");
    return;
  }

  // ---------- GAME BOARD ----------
  sudokuBoard.innerHTML = "";

  for (let i = 0; i < NUM_ROWS; i++) {
    for (let j = 0; j < NUM_ROWS; j++) {
      const tile = document.createElement("div");
      tile.id = `${i + 1}-${j + 1}`;
      tile.classList.add("tile", "game-board-tile");

      if ((i + 1) % SQRT_N === 0) tile.classList.add("game-bottom-tile");
      if ((j + 1) % SQRT_N === 0) tile.classList.add("game-right-tile");

      sudokuBoard.appendChild(tile);
    }
  }

  // ---------- NUMBER BOARD ----------
  numberBoard.innerHTML = "";

  for (let i = 1; i <= 9; i++) {
    const btn = document.createElement("div");
    btn.classList.add("numbers-tile");
    btn.textContent = i;
    numberBoard.appendChild(btn);
  }
}
