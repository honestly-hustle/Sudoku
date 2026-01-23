export const getGameFromLocalStorage = () => {
  try {
    const emptyGameBoard = JSON.parse(localStorage.getItem("emptyGameBoard"));
    const gameBoard = JSON.parse(localStorage.getItem("gameBoard"));

    if (Array.isArray(emptyGameBoard) && Array.isArray(gameBoard)) {
      return { emptyGameBoard, gameBoard };
    }
  } catch (err) {
    console.warn("Corrupted Sudoku data in localStorage");
  }
  return null;
};

export const setGameInLocalStorage = (emptyGameBoard, gameBoard) => {
  localStorage.setItem("emptyGameBoard", JSON.stringify(emptyGameBoard));
  localStorage.setItem("gameBoard", JSON.stringify(gameBoard));
};

// OPTIONAL — only if you keep progress tracking
export const setUserBoardInLocalStorage = (userBoard) => {
  localStorage.setItem("userBoard", JSON.stringify(userBoard));
};

export const getUserBoardFromLocalStorage = () => {
  try {
    const board = JSON.parse(localStorage.getItem("userBoard"));
    return Array.isArray(board) ? board : null;
  } catch {
    return null;
  }
};

export const setUserBoard = (board) => {
  localStorage.setItem("userBoard", JSON.stringify(board));
};

export const getUserBoard = () => {
  const board = JSON.parse(localStorage.getItem("userBoard"));
  return Array.isArray(board) ? board : null;
};

