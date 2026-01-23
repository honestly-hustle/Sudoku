import { BLANK_CELL , NUM_ROWS , SQRT_N } from "./constants.js";

const gameBoard = [];


function creategameBoard() {
    for ( let i = 0 ; i < NUM_ROWS; i++) {
        gameBoard[i] = [];
        for( let j = 0 ; j < NUM_ROWS; j++) {
            gameBoard[i][j] = 0;
        }
    }
}

function generateRandom(num) {
    return Math.floor(Math.random() * num + 1);
}

function usedInRow(row, num) {
    for (let j = 0; j < NUM_ROWS; j++) {
        if (gameBoard[row][j] === num) return true;
    }
    return false;
}

function usedInCol(col, num) {
    for (let i = 0; i < NUM_ROWS; i++) {
        if (gameBoard[i][col] === num) return true;
    }
    return false;
}


function usedInBox(startRow, startCol, num) {
    for(let i = 0 ; i < SQRT_N; i++){
        for( let j = 0 ; j < SQRT_N; j++) {
            if (gameBoard[startRow + i][startCol + j] === num) {
                return true;
            }
        }
    }
    return false;
}

function isPlaceable(row, col, num) {
    return (
        !usedInRow(row, num) &&
        !usedInCol(col, num) &&
        !usedInBox(
          row - (row % SQRT_N),
          col - (col % SQRT_N),
          num
        )
    );
}


function fillSmallGird(row, col){
    for(let i = row ; i < row + SQRT_N; i++) {
        for( let j = col; j < col + SQRT_N; j++) {
            let numberAtIndex = generateRandom(NUM_ROWS);
            while( usedInBox (row, col, numberAtIndex)) {
                numberAtIndex = generateRandom(NUM_ROWS);
            }
            gameBoard[i][j] = numberAtIndex;
        }
    } 
}

function generateDiagonal() {
    for ( let i = 0 ; i < NUM_ROWS; i += SQRT_N) {
        fillSmallGird(i,i);
    }
}

function fillRemainingCells(i, j) {
    if (i == NUM_ROWS - 1 && j === NUM_ROWS) {
        return true;
    }
    if (j >= NUM_ROWS) {
        i = i + 1;
        j = 0;
    }

    if ( i < SQRT_N) {
        if ( j < SQRT_N) {
            j = SQRT_N;
        }
    }

    else if ( i < NUM_ROWS - SQRT_N) {
        if ( j == Math.floor(i / SQRT_N) * SQRT_N) {
            j = j + SQRT_N;
        }
    }

    else {
    if (j === NUM_ROWS - SQRT_N) {
        i = i + 1;
        j = 0;
        if (i >= NUM_ROWS) return true;
    }
}


    for ( let num = 1 ; num <= NUM_ROWS; num++ ) {
        if ( isPlaceable (i , j, num)) {
            gameBoard[i][j] = num;
            if (fillRemainingCells(i , j + 1)) {
                return true;
            }
            gameBoard[i][j] = 0;
        }
    }

    return false;
}

export function removeKElements(k, board) {
    let removed = 0;

    while (removed < k) {
        const row = generateRandom(NUM_ROWS) - 1;
        const col = generateRandom(NUM_ROWS) - 1;

        if (board[row][col] !== 0) {
            board[row][col] = 0;
            removed++;
        }
    }
    return board;
}


export default function newGame() {
    creategameBoard();
    generateDiagonal();
    fillRemainingCells(0, SQRT_N);

    return gameBoard.map(row => [...row]); // protect solution
}








