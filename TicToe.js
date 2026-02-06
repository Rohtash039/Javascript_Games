document.addEventListener("DOMContentLoaded", () => {

  const squares = document.querySelectorAll(".square");
  const boardEl = document.querySelector(".board");

  const scoreP1 = document.querySelector(".player1 .score");
  const scoreP2 = document.querySelector(".player2 .score");
  const scoreTie = document.querySelector(".ties .score");

  const swapBtn = document.querySelector(".swap");

  const moveSound = document.getElementById("moveSound");
  const winSound = document.getElementById("winSound");

  let board = ["", "", "", "", "", "", "", "", ""];
  let currentPlayer = "X";
  let gameOver = false;
  let vsComputer = true;

  let p1 = 0, p2 = 0, tie = 0;

  const wins = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  function drawMark(square, player) {
    square.innerHTML = player === "X"
      ? `<div class="x"></div>`
      : `<div class="o"></div>`;
  }

  function checkWinner(b) {
    for (let combo of wins) {
      const [a,b1,c] = combo;
      if (b[a] && b[a] === b[b1] && b[a] === b[c]) {
        return { winner: b[a], combo };
      }
    }
    return b.includes("") ? null : { winner: "tie" };
  }

  /* ----- DRAW WIN LINE -----*/
  function drawWinLine(combo) {
  const line = document.createElement("div");
  line.className = "win-line";

  // horizontal rows
  if (combo.toString() === "0,1,2") {
    line.style.top = "16.66%";
    line.style.left = "0";
    line.style.width = "100%";
  }
  if (combo.toString() === "3,4,5") {
    line.style.top = "50%";
    line.style.left = "0";
    line.style.width = "100%";
  }
  if (combo.toString() === "6,7,8") {
    line.style.top = "83.33%";
    line.style.left = "0";
    line.style.width = "100%";
  }

  // vertical columns
  if (combo.toString() === "0,3,6") {
    line.style.top = "0";
    line.style.left = "16.66%";
    line.style.width = "100%";
    line.style.transform = "rotate(90deg)";
  }
  if (combo.toString() === "1,4,7") {
    line.style.top = "0";
    line.style.left = "50%";
    line.style.width = "100%";
    line.style.transform = "rotate(90deg)";
  }
  if (combo.toString() === "2,5,8") {
    line.style.top = "0";
    line.style.left = "83.33%";
    line.style.width = "100%";
    line.style.transform = "rotate(90deg)";
  }

  // diagonals
  if (combo.toString() === "0,4,8") {
    line.style.top = "0";
    line.style.left = "0";
    line.style.width = "141%";
    line.style.transform = "rotate(45deg)";
  }
  if (combo.toString() === "2,4,6") {
    line.style.top = "0";
    line.style.left = "100%";
    line.style.width = "141%";
    line.style.transform = "rotate(-45deg)";
    line.style.transformOrigin = "right center";
  }

  boardEl.appendChild(line);
}


  function minimax(newBoard, player) {
    const result = checkWinner(newBoard);
    if (result?.winner === "O") return { score: 1 };
    if (result?.winner === "X") return { score: -1 };
    if (result?.winner === "tie") return { score: 0 };

    const moves = [];

    for (let i = 0; i < 9; i++) {
      if (!newBoard[i]) {
        const move = { index: i };
        newBoard[i] = player;

        const next = minimax(newBoard, player === "O" ? "X" : "O");
        move.score = next.score;

        newBoard[i] = "";
        moves.push(move);
      }
    }

    return player === "O"
      ? moves.reduce((a,b)=> b.score>a.score?b:a)
      : moves.reduce((a,b)=> b.score<a.score?b:a);
  }

  function aiMove() {
    const best = minimax(board, "O");
    makeMove(best.index);
  }

  function makeMove(index) {
    if (board[index] || gameOver) return;

    board[index] = currentPlayer;
    drawMark(squares[index], currentPlayer);

    moveSound.currentTime = 0;
    moveSound.play();

    const result = checkWinner(board);
    if (result) return endGame(result);

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    if (vsComputer && currentPlayer === "O") {
      setTimeout(aiMove, 250);
    }
  }

  function endGame(result) {
  gameOver = true;

  if (result.winner === "X") {
    scoreP1.textContent = ++p1;
    drawWinLine(result.combo);
  } else if (result.winner === "O") {
    scoreP2.textContent = ++p2;
    drawWinLine(result.combo);
  } else {
    scoreTie.textContent = ++tie;
  }

  // remove hover previews so line is visible
  squares.forEach(sq => sq.classList.remove("preview-x", "preview-o"));

  // play sound after line renders
  setTimeout(() => winSound.play(), 50);
}


  function restartGame() {
    board.fill("");
    currentPlayer = "X";
    gameOver = false;

    squares.forEach(s => s.innerHTML = "");
    document.querySelectorAll(".win-line").forEach(l => l.remove());
  }


  /* ----- CLICK EVENTS ---- */
squares.forEach((sq,i)=> sq.addEventListener("click",()=>makeMove(i)));


/* ----- HOVER PREVIEW LOGIC (INSERT HERE) ----- */
squares.forEach((sq, i) => {

  sq.addEventListener("mouseenter", () => {
    if (board[i] || gameOver) return;

    sq.classList.add(currentPlayer === "X" ? "preview-x" : "preview-o");
  });

  sq.addEventListener("mouseleave", () => {
    sq.classList.remove("preview-x", "preview-o");
  });

});


/* ------ RESTART ON BOARD CLICK ------ */
boardEl.addEventListener("click", (e) => {
  if (!gameOver) return;

  // wait a moment so winning animation is visible
  setTimeout(restartGame, 500);
});



  /* ----- FIX 1P / 2P TEXT ------ */
  swapBtn.addEventListener("click", () => {
    vsComputer = !vsComputer;

    swapBtn.querySelector(".p1").style.display = vsComputer ? "block" : "none";
    swapBtn.querySelector(".p2").style.display = vsComputer ? "none" : "block";

    document.querySelector(".player2 .p1").textContent =
      vsComputer ? "Computer" : "Player 2";

    restartGame();
  });

});
