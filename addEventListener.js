import createNewGame from "./createNewGame.js";
import { initGameFunction } from "./gameFunction.js";
import { resetTimer, startTimer } from "./timer.js";
import { gameTileClicked, numberTileClicked } from "./gameFunction.js";
import { resetMistakes } from "./gameFunction.js";
import { getGameFromLocalStorage, getUserBoard } from "./localStorage.js";
import { giveHint } from "./gameFunction.js";
import { useHint, resetHints } from "./hintManager.js";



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
      const saved = getGameFromLocalStorage();
      const userBoard = getUserBoard();
      if (!saved || !userBoard) return;

      const { emptyGameBoard } = saved;

      for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 9; j++) {
          const tile = document.getElementById(`${i + 1}-${j + 1}`);
          tile.className = "tile game-board-tile";

          // fixed cells (original puzzle)
          if (emptyGameBoard[i][j] !== 0) {
            tile.textContent = emptyGameBoard[i][j];
            tile.classList.add("fixed");
          } 
          // user-entered cells (cleared on restart)
          else {
            tile.textContent = "";
          }

          if ((i + 1) % 3 === 0) tile.classList.add("game-bottom-tile");
          if ((j + 1) % 3 === 0) tile.classList.add("game-right-tile");
        }
      }

      resetMistakes();
      initGameFunction(); // re-freezes solution
      resetTimer();
      startTimer();
      resetHints(); 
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

  if (hintBtn) hintBtn.onclick = useHint;
};

export default addEventListeners;
