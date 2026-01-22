import { NUM_ROWS } from "/constants.js";

const sudokuBoard = document.querySelector(".board");
const numberBoard = document.querySelector(".numbers");

function generateNumberBoard() {
  for (let i = 0; i < NUM_ROWS; i++) {
    const numberTile = document.createElement("div");
    numberTile.setAttribute("id", i + 1);
    numberTile.classList.add("tile", "numbers-tile");
    numberTile.innerText = i + 1;
    numberBoard.appendChild(numberTile);
  }
}

function generateGameBoard() {
  for (let i = 0; i < NUM_ROWS; i++) {
    for (let j = 0; j < NUM_ROWS; j++) {
      const gameTile = document.createElement("div");
      gameTile.setAttribute("id", `${i + 1}-${j + 1}`);
      gameTile.classList.add("tile", "game-board-tile");

      if ((i + 1) % 3 === 0) gameTile.classList.add("game-bottom-tile");
      if ((j + 1) % 3 === 0) gameTile.classList.add("game-right-tile");

      sudokuBoard.appendChild(gameTile);
    }
  }
}

export function generateBoard() {
  generateNumberBoard();
  generateGameBoard();
}

