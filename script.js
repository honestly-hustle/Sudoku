console.log("SCRIPT LOADED");


import { generateBoard } from "./generateGameBoard.js";
import addEventListeners from "./addEventListener.js";


window.addEventListener("DOMContentLoaded", () => {
  const gameDone = document.querySelector(".game-done");
  if (gameDone) gameDone.style.display = "none";

  generateBoard();
  addEventListeners();
});
