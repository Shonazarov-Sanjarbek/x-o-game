const cells = document.querySelectorAll(".cell");
const playerText = document.getElementById("player");
const resetBtn = document.getElementById("reset");

let currentPlayer = "X";
let gameOver = false;

const board = ["", "", "", "", "", "", "", "", ""];

const winCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// Cell bosilganda
cells.forEach((cell) => {
  cell.addEventListener("click", () => {
    if (gameOver) return;

    const index = cell.getAttribute("data-index");

    if (board[index] !== "") return; // band joyga bosilmasin

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;

    if (checkWin()) {
      alert(`🏆 ${currentPlayer} g‘olib bo‘ldi!`);
      gameOver = true;
      return;
    }

    if (board.every((c) => c !== "")) {
      alert("🤝 Durrang!");
      gameOver = true;
      return;
    }

    // O‘yinchini almashtirish
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    playerText.textContent = currentPlayer;
  });
});

function checkWin() {
  return winCombinations.some((combo) => {
    return combo.every((i) => board[i] === currentPlayer);
  });
}

// Qayta o‘ynash
resetBtn.addEventListener("click", () => {
  for (let i = 0; i < 9; i++) {
    board[i] = "";
    cells[i].textContent = "";
  }
  currentPlayer = "X";
  playerText.textContent = "X";
  gameOver = false;
});
