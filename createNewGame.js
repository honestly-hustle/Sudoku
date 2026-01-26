import newGame, { removeKElements } from "./gameLogic.js";
import { NUM_ROWS } from "./constants.js";
import { initGameFunction } from "./gameFunction.js";
import { setGameInLocalStorage, setUserBoard } from "./localStorage.js";
import { resetHints } from "./hintManager.js";

let gameBoard, emptyGameBoard;

const createNewGame = () => {
  gameBoard = newGame();

  // IMPORTANT: real difficulty
  emptyGameBoard = removeKElements(40, gameBoard);

  setGameInLocalStorage(emptyGameBoard, gameBoard);
  setUserBoard(JSON.parse(JSON.stringify(emptyGameBoard)));

  // hide win overlay
  const overlay = document.querySelector(".game-done");
  if (overlay) overlay.style.display = "none";

  for (let i = 0; i < NUM_ROWS; i++) {
    for (let j = 0; j < NUM_ROWS; j++) {
      const tile = document.getElementById(`${i + 1}-${j + 1}`);
      tile.className = "tile game-board-tile";

      if (emptyGameBoard[i][j] !== 0) {
        tile.textContent = emptyGameBoard[i][j];
        tile.classList.add("fixed");
      } else {
        tile.textContent = "";
      }

      if ((i + 1) % 3 === 0) tile.classList.add("game-bottom-tile");
      if ((j + 1) % 3 === 0) tile.classList.add("game-right-tile");
    }
  }

  resetHints();
  initGameFunction();

  return gameBoard;
};

export default createNewGame;
export const getGameBoard = () => gameBoard;
