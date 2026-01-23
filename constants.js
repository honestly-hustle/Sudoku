const BLANK_CELL = 0;
const NUM_ROWS = 9;
const SQRT_N = Math.sqrt(NUM_ROWS);

if (!Number.isInteger(SQRT_N)) {
  throw new Error("NUM_ROWS must be a perfect square");
}

const NUM_CELLS = NUM_ROWS * NUM_ROWS;

export { BLANK_CELL, NUM_ROWS, SQRT_N, NUM_CELLS };
