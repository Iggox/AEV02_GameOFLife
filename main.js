const canvas = document.getElementById("life");
const ctx = canvas.getContext("2d");
const CELL_SIZE = 12;
ctx.fillStyle = "limegreen";
const COLS = Math.floor(canvas.width / CELL_SIZE);
const ROWS = Math.floor(canvas.height / CELL_SIZE);
// Crea una cuadrícula vacía (0 = muerta, 1 = viva)
function createGrid(rows, cols, fill = false) {
  const g = new Array(rows);
  for (let r = 0; r < rows; r++) {
    g[r] = new Array(cols).fill(fill ? 1 : 0);
  }
  return g;
}
let grid = createGrid(ROWS, COLS, false);

function randomize(p = 0.2) {
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      grid[r][c] = Math.random() < p ? 1 : 0;
    }
  }
}
randomize(0.2);

function draw(showGrid = true) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (grid[r][c]) {
        ctx.fillRect(c * CELL_SIZE, r * CELL_SIZE, CELL_SIZE, CELL_SIZE);
      }
    }
  }
  // Rejilla opcional
  //   if (showGrid) {
  //     ctx.beginPath();
  //     for (let x = 0; x <= COLS; x++) {
  //       ctx.moveTo(x * CELL_SIZE, 0);
  //       ctx.lineTo(x * CELL_SIZE, ROWS * CELL_SIZE);
  //     }
  //     for (let y = 0; y <= ROWS; y++) {
  //       ctx.moveTo(0, y * CELL_SIZE);
  //       ctx.lineTo(COLS * CELL_SIZE, y * CELL_SIZE);
  //     }
  //     ctx.stroke();
  //   }
}
draw();

function neighbors(r, c) {
  let n = 0;
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const rr = (r + dr + ROWS) % ROWS;
      const cc = (c + dc + COLS) % COLS;
      n += grid[rr][cc];
    }
  }
  return n;
}
function step() {
  const next = createGrid(ROWS, COLS, false);
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const alive = grid[r][c] === 1;
      const n = neighbors(r, c);
      next[r][c] =
        (alive && (n === 2 || n === 3)) || (!alive && n === 3) ? 1 : 0;
    }
  }
  grid = next;
  draw();
}

let botonReinicio = document.getElementById("resetBtn");
let generations = 0;

botonReinicio.addEventListener("click", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  randomize(0.2);
  generations = 0;
});

let botonLimpiar = document.getElementById("limpiarBtn");
botonLimpiar.addEventListener("click", () => {
  grid = createGrid(ROWS, COLS, false);
  draw();
  generations = 0;
});

let botonPatronesClasicos = document.getElementById("patronesClasicos");
botonPatronesClasicos.addEventListener("click", () => {
  grid = createGrid(ROWS, COLS, false);
  function setBlinker(r, c) {
    grid[r][c - 1] = 1;
    grid[r][c] = 1;
    grid[r][c + 1] = 1;
  }

  function setToad(r, c) {
    grid[r][c - 1] = 1;
    grid[r][c] = 1;
    grid[r][c + 1] = 1;
    grid[r - 1][c] = 1;
    grid[r - 1][c + 1] = 1;
    grid[r - 1][c + 2] = 1;
  }

  function setBeacon(r, c) {
    grid[r][c] = 1;
    grid[r][c + 1] = 1;
    grid[r - 1][c] = 1;
    grid[r - 1][c + 1] = 1;
    grid[r - 2][c - 2] = 1;
    grid[r - 2][c - 3] = 1;
    grid[r - 3][c - 2] = 1;
    grid[r - 3][c - 3] = 1;
  }

  function setGlider(r, c) {
    grid[r][c] = 1;
    grid[r][c + 1] = 1;
    grid[r][c + 2] = 1;
    grid[r - 1][c + 2] = 1;
    grid[r - 2][c + 1] = 1;
  }
  setGlider(10, 10);
  setToad(10, 20);
  setBeacon(20, 10);
  setBlinker(20, 20);

  generations = 0;
});

let running = true;
function loop() {
  if (running) {
    step();
    generations++;
    document.getElementById("numeroGen").innerHTML = generations;
  }
  setTimeout(() => {
    requestAnimationFrame(loop);
  }, 100);
}
loop();
// (Espacio) para pausar/reanudar
document.addEventListener("keydown", (e) => {
  if (running == true) {
    console.log("Simulación pausada");
  } else {
    console.log("Simulación en ejecución");
  }
  if (e.key === " ") {
    running = !running;
    e.preventDefault();
  }
});

console.log(grid);
