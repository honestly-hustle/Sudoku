import { NUM_ROWS } from "./constants.js";
import { getGameBoard } from "./createNewGame.js";
import { getUserBoard } from "./localStorage.js"; // or wherever current board is stored




export const checkIfWon = () => {
  const solution = getGameBoard();
  const userBoard = getUserBoard();

  for (let i = 0; i < NUM_ROWS; i++) {
    for (let j = 0; j < NUM_ROWS; j++) {
      if (userBoard[i][j] !== solution[i][j]) {
        return false;
      }
    }
  }

  gameCompleted();
  return true;
};

const gameCompleted = () => {
  document.querySelector(".game-container").style.display = "none";
  document.querySelector(".game-done").style.display = "block";
};
