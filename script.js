import { generateBoard } from "./generateGameBoard.js";
import createNewGame from "./createNewGame.js";
import addEventListeners from "./addEventListener.js";
import { initGameFunction } from "./gameFunction.js";
import { startTimer, resetTimer } from "./timer.js";

window.addEventListener("DOMContentLoaded", () => {
  generateBoard();
  createNewGame(true);
  initGameFunction();
  addEventListeners();

  resetTimer();
  startTimer();
});
