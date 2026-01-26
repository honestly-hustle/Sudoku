import createNewGame from "./createNewGame.js";
import { initGameFunction } from "./gameFunction.js";
import { resetTimer, startTimer } from "./timer.js";
import { gameTileClicked, numberTileClicked, giveHint } from "./gameFunction.js";
import { resetMistakes } from "./gameFunction.js";


const addEventListeners = () => {
  const newGameBtns = document.querySelectorAll(".new-game-btn");
  const restartBtns = document.querySelectorAll(".restart-same-game");
  const numberBoard = document.querySelector(".numbers");
  const sudokuBoard = document.querySelector(".board");
  const hintBtn = document.querySelector(".hint-btn");

  newGameBtns.forEach(btn => {
    btn.onclick = () => {
      createNewGame(true);
      initGameFunction();
      resetTimer();
      startTimer();
     initGameFunction();
resetMistakes();


    };
  });

  restartBtns.forEach(btn => {
    btn.onclick = () => {
      createNewGame(false);
      initGameFunction();
      resetTimer();
      startTimer();
      initGameFunction();
resetMistakes();


    };
  });

  numberBoard.onclick = (e) => {
    if (e.target.classList.contains("numbers-tile")) {
      numberTileClicked(Number(e.target.innerText));
    }
  };

  sudokuBoard.onclick = (e) => {
    console.log("TILE CLICKED")
    console.log(e)
    if (e.target.classList.contains("game-board-tile")) {
      gameTileClicked(e.target.id);
    }
  };

  if (hintBtn) hintBtn.onclick = giveHint;
};

export default addEventListeners;
