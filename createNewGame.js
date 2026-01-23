import newGame, { removeKElements } from "./gameLogic.js";
import { NUM_ROWS } from "./constants.js";
import { getGameFromLocalStorage, setGameInLocalStorage } from "./localStorage.js";




let gameBoard, emptyGameBoard;

const createNewGame = (isNewGame) => {
  const items = getGameFromLocalStorage();

  if (!isNewGame && items?.gameBoard && items?.emptyGameBoard) {
    gameBoard = items.gameBoard;
    emptyGameBoard = items.emptyGameBoard;
  } else {
    gameBoard = newGame();
    emptyGameBoard = removeKElements(
      40,
      gameBoard.map(row => [...row])
    );
    setGameInLocalStorage(emptyGameBoard, gameBoard);
  }

  for (let i = 0; i < NUM_ROWS; i++) {
    for (let j = 0; j < NUM_ROWS; j++) {
      const tile = document.getElementById(`${i + 1}-${j + 1}`);
      if (!tile) continue;

      tile.innerText =
        emptyGameBoard[i][j] === 0 ? "" : emptyGameBoard[i][j];
      tile.classList.remove("wrong-active-ans");
    }
  }

  return gameBoard;
};

export default createNewGame;
export const getGameBoard = () => gameBoard;
