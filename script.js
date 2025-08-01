const board = document.getElementById("board");
const resultText = document.getElementById("resultText");
const result = document.getElementById("result");
const xScore = document.getElementById("xScore");
const oScore = document.getElementById("oScore");
const drawScore = document.getElementById("drawScore");
const restartBtn = document.getElementById("restart");
const playAgainBtn = document.getElementById("playAgain");
const homeBtn = document.getElementById("home");
const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const vsPlayerBtn = document.getElementById("vsPlayer");
const vsAIBtn = document.getElementById("vsAI");
const themeToggle = document.getElementById("themeToggle");

let currentPlayer = "X";
let cells = [];
let gameMode = "PVP"; // or "AI"
let scores = { X: 0, O: 0, Draw: 0 };

// Initialize game board
function initBoard() {
  board.innerHTML = "";
  cells = Array(9).fill("");
  currentPlayer = "X";

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.dataset.index = i;
    cell.addEventListener("click", handleMove);
    board.appendChild(cell);
  }

  result.classList.remove("active");
}

// Handle player move
function handleMove(e) {
  const index = e.target.dataset.index;
  if (cells[index] !== "") return;

  cells[index] = currentPlayer;
  e.target.textContent = currentPlayer;

  if (checkWin(currentPlayer)) {
    scores[currentPlayer]++;
    updateScoreboard();
    showResult(`${currentPlayer} Wins!`);
    return;
  }

  if (cells.every(cell => cell !== "")) {
    scores.Draw++;
    updateScoreboard();
    showResult("It's a Draw!");
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";

  if (gameMode === "AI" && currentPlayer === "O") {
    setTimeout(aiMove, 400); // delay for realism
  }
}

// Smart unbeatable AI move using Minimax
function aiMove() {
  let bestScore = -Infinity;
  let bestMove;

  for (let i = 0; i < cells.length; i++) {
    if (cells[i] === "") {
      cells[i] = "O";
      let score = minimax(cells, 0, false);
      cells[i] = "";
      if (score > bestScore) {
        bestScore = score;
        bestMove = i;
      }
    }
  }

  const cell = board.querySelector(`[data-index="${bestMove}"]`);
  if (cell) cell.click();
}

// Minimax algorithm
function minimax(boardState, depth, isMaximizing) {
  const winner = checkWinnerMinimax(boardState);
  if (winner === "X") return -10 + depth;
  if (winner === "O") return 10 - depth;
  if (boardState.every(cell => cell !== "")) return 0;

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (let i = 0; i < boardState.length; i++) {
      if (boardState[i] === "") {
        boardState[i] = "O";
        let score = minimax(boardState, depth + 1, false);
        boardState[i] = "";
        bestScore = Math.max(score, bestScore);
      }
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for (let i = 0; i < boardState.length; i++) {
      if (boardState[i] === "") {
        boardState[i] = "X";
        let score = minimax(boardState, depth + 1, true);
        boardState[i] = "";
        bestScore = Math.min(score, bestScore);
      }
    }
    return bestScore;
  }
}

// Check winner for minimax
function checkWinnerMinimax(state) {
  const winPatterns = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
  ];
  for (const pattern of winPatterns) {
    const [a, b, c] = pattern;
    if (state[a] && state[a] === state[b] && state[a] === state[c]) {
      return state[a];
    }
  }
  return null;
}

// Check win for game logic
function checkWin(player) {
  const winPatterns = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
  ];
  return winPatterns.some(pattern => 
    pattern.every(i => cells[i] === player)
  );
}

// Score update
function updateScoreboard() {
  xScore.textContent = scores.X;
  oScore.textContent = scores.O;
  drawScore.textContent = scores.Draw;
}

// Show result
function showResult(message) {
  resultText.textContent = message;
  result.classList.add("active");
  board.querySelectorAll(".cell").forEach(cell => cell.removeEventListener("click", handleMove));
}

// UI buttons
restartBtn.addEventListener("click", initBoard);
playAgainBtn.addEventListener("click", initBoard);
homeBtn.addEventListener("click", () => {
  gameScreen.classList.remove("active");
  startScreen.classList.add("active");
});

// Mode selection
vsPlayerBtn.addEventListener("click", () => {
  gameMode = "PVP";
  startScreen.classList.remove("active");
  gameScreen.classList.add("active");
  initBoard();
});

vsAIBtn.addEventListener("click", () => {
  gameMode = "AI";
  startScreen.classList.remove("active");
  gameScreen.classList.add("active");
  initBoard();
});

// Dark mode toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
