import { NUM_ROWS } from "./constants.js";
import { getGameBoard } from "./createNewGame.js";
import { getUserBoard } from "./localStorage.js"; // or wherever current board is stored
import { stopTimer } from "./timer.js";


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
  stopTimer();

  const gameContainer = document.querySelector(".game-container");
  gameContainer.style.display = "none";

  const gameDone = document.querySelector(".game-done");
  gameDone.style.display = "block";
};

