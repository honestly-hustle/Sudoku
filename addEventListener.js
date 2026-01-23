import createNewGame from "./createNewGame.js";
import {
  gameTileClicked,
  numberTileClicked
} from "./gameFunction.js";

const addEventListeners = () => {
  const newGameBtns = document.querySelectorAll(".new-game-btn");
  const restartBtns = document.querySelectorAll(".restart-same-game");
  const numberBoard = document.querySelector(".numbers");
  const sudokuBoard = document.querySelector(".board");

  newGameBtns.forEach(btn =>
    btn.onclick = () => createNewGame(true)
  );

  restartBtns.forEach(btn =>
    btn.onclick = () => createNewGame(false)
  );

  // Number selection (delegation)
  numberBoard.onclick = (e) => {
    const tile = e.target;
    if (!tile.classList.contains("numbers-tile")) return;

    numberTileClicked(Number(tile.innerText));
  };

  // Board cell selection (delegation)
  sudokuBoard.onclick = (e) => {
    const tile = e.target;
    if (!tile.classList.contains("game-board-tile")) return;

    gameTileClicked(tile.id);
  };
};

export default addEventListeners;
