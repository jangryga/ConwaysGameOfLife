
const GRID_SIZE = 300;
const LIVE_CELL = "#101010";
const DEAD_CELL = "#fff";
const CELL_SIZE = 5;
const BACKGROUND = "#101010"

const fps = 50;

game.width = GRID_SIZE * CELL_SIZE;
game.height = GRID_SIZE * CELL_SIZE;

const ctx = game.getContext("2d");

function initGrid() {
  const grid = [];

  for (let i = 0; i < GRID_SIZE; i++) {
    grid[i] = [];
    for (let j = 0; j < GRID_SIZE; j++) {
      grid[i][j] = Math.random() > 0.5 ? 1 : 0;
    }
  }
  return grid;
}

function draw(grid) {
  for (let i = 0; i < GRID_SIZE; i++) {
    for (let j = 0; j < GRID_SIZE; j++) {
      ctx.fillStyle = grid[i][j] === 1 ? LIVE_CELL : DEAD_CELL;
      ctx.fillRect(i*CELL_SIZE, j*CELL_SIZE, CELL_SIZE, CELL_SIZE);
    }
  }
}

function applyConwaysStep(grid) {
  const newGrid = Array.from({ length: GRID_SIZE }, () =>
    Array.from({ length: GRID_SIZE }, () => 0),
  );

  for (let i = 0; i < GRID_SIZE; i++) {
    for (let j = 0; j < GRID_SIZE; j++) {
      let neighbours = 0;
      for (let di = -1; di <= 1; di ++) {
        for (let dj = -1; dj <= 1; dj ++) {
          if (di == 0 && dj == 0) continue;
          const ni = (i + di + GRID_SIZE) % GRID_SIZE;
          const nj = (j + dj + GRID_SIZE) % GRID_SIZE;

          neighbours += grid[ni][nj];
        }
      }

      if (grid[i][j] === 1) {
        newGrid[i][j] = neighbours === 2 || neighbours === 3 ? 1 : 0
      } else {
        newGrid[i][j] = neighbours === 3 ? 1 : 0;
      }
    }
  }

  return newGrid
}

let grid = initGrid();

function clear() {
    ctx.fillStyle = BACKGROUND
    ctx.fillRect(0, 0, game.width, game.height)
}

function frame() {
  clear();
  draw(grid);
  grid = applyConwaysStep(grid);
  setTimeout(frame, 1000 / fps);
}

frame();
