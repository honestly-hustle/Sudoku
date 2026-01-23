import createNewGame from "./createNewGame.js";
import { NUM_ROWS, SQRT_N } from "./constants.js";


const sudokuBoard = document.querySelector(".board");
const numberBoard = document.querySelector(".numbers");

function generateNumberBoard() {
  numberBoard.innerHTML = "";

  for (let i = 0; i < NUM_ROWS; i++) {
    const numberTile = document.createElement("div");
    numberTile.id = i + 1;
    numberTile.classList.add("tile", "numbers-tile");
    numberTile.innerText = i + 1;
    numberBoard.appendChild(numberTile);
  }
}

function generateGameBoard() {
  sudokuBoard.innerHTML = "";

  for (let i = 0; i < NUM_ROWS; i++) {
    for (let j = 0; j < NUM_ROWS; j++) {
      const gameTile = document.createElement("div");
      gameTile.id = `${i + 1}-${j + 1}`;
      gameTile.classList.add("tile", "game-board-tile");

      if ((i + 1) % SQRT_N === 0) gameTile.classList.add("game-bottom-tile");
      if ((j + 1) % SQRT_N === 0) gameTile.classList.add("game-right-tile");

      sudokuBoard.appendChild(gameTile);
    }
  }
}

export function generateBoard() {
  if (!sudokuBoard || !numberBoard) return;

  generateNumberBoard();
  generateGameBoard();
  createNewGame(true);
}
