const submitBtn = document.getElementById("submit");
const form = document.getElementById("form");
const game = document.getElementById("game");
const message = document.querySelector(".message");
const cells = document.querySelectorAll(".cell");

let player1 = "";
let player2 = "";
let currentPlayer = "X";
let gameActive = true;

const winPatterns = [
  [1,2,3],[4,5,6],[7,8,9],
  [1,4,7],[2,5,8],[3,6,9],
  [1,5,9],[3,5,7]
];

submitBtn.addEventListener("click", () => {
  player1 = document.getElementById("player-1").value.trim();
  player2 = document.getElementById("player-2").value.trim();

  if (!player1 || !player2) {
    alert("Please enter both player names");
    return;
  }

  form.classList.add("hidden");
  game.classList.remove("hidden");
  message.textContent = `${player1}, you're up`;
});

cells.forEach(cell => {
  cell.addEventListener("click", () => {
    if (!gameActive || cell.textContent !== "") return;

    cell.textContent = currentPlayer;

    if (checkWin()) {
      const winner = currentPlayer === "X" ? player1 : player2;
      message.textContent = `${winner} congratulations you won!`;
      gameActive = false;
      return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    message.textContent =
      currentPlayer === "X"
        ? `${player1}, you're up`
        : `${player2}, you're up`;
  });
});

function checkWin() {
  return winPatterns.some(pattern =>
    pattern.every(id =>
      document.getElementById(id).textContent === currentPlayer
    )
  );
}
