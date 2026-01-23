import { setUserBoard } from "./localStorage.js";
import { getGameBoard } from "./createNewGame.js";



export let prevClickedTile = null;
let selectedCellId = null;

const matchesSolution = (value) => {
  const [row, col] = selectedCellId.split("-").map(Number);
  const solution = getGameBoard();
  return solution[row - 1][col - 1] === value;
};

export const gameTileClicked = (id) => {
  const tile = document.getElementById(id);
  if (!tile) return;

  if (prevClickedTile) {
    prevClickedTile.classList.remove("active", "wrong-active-ans");
  }

  // Prevent editing fixed correct cells
  if (tile.classList.contains("user-input-correct-ans")) return;

  tile.classList.add("active");
  if (tile.classList.contains("wrong-ans")) {
    tile.classList.add("wrong-active-ans");
  }

  prevClickedTile = tile;
  selectedCellId = id;
};

export const numberTileClicked = (value) => {
  if (!prevClickedTile || !selectedCellId) return;

  prevClickedTile.textContent = value;

  if (!matchesSolution(value)) {
    prevClickedTile.classList.add("wrong-ans", "wrong-active-ans");
    return;

  

  }
 

  // Correct input
  prevClickedTile.classList.remove("wrong-ans", "wrong-active-ans", "active");
  prevClickedTile.classList.add("user-input-correct-ans");

  prevClickedTile = null;
  selectedCellId = null;

  checkIfWon();
};



