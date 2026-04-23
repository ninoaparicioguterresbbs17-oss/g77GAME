/* ===================== script.js ===================== */
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let paddle, ball, score, best = 0, running = false;

function init() {
  paddle = { x: 160, y: 460, w: 80, h: 12, speed: 10 };
  ball = { x: 200, y: 50, r: 10, dx: 3, dy: 3 };
  score = 0;
  running = true;

  document.getElementById("score").innerText = "Score: 0";
  document.getElementById("status").innerText = "";
}

function startGame() {
  init();
  requestAnimationFrame(update);
}

function drawPaddle() {
  ctx.fillStyle = "lime";
  ctx.fillRect(paddle.x, paddle.y, paddle.w, paddle.h);
}

function drawBall() {
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
  ctx.fillStyle = "yellow";
  ctx.fill();
  ctx.closePath();
}

function update() {
  if (!running) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // move ball
  ball.x += ball.dx;
  ball.y += ball.dy;

  // wall bounce
  if (ball.x - ball.r < 0 || ball.x + ball.r > canvas.width) ball.dx *= -1;
  if (ball.y - ball.r < 0) ball.dy *= -1;

  // paddle collision
  if (
    ball.y + ball.r >= paddle.y &&
    ball.x >= paddle.x &&
    ball.x <= paddle.x + paddle.w
  ) {
    ball.dy *= -1;
    ball.y = paddle.y - ball.r;
    score++;

    document.getElementById("score").innerText = "Score: " + score;

    ball.dx *= 1.05;
    ball.dy *= 1.05;
  }

  // game over
  if (ball.y - ball.r > canvas.height) {
    running = false;
    if (score > best) best = score;

    document.getElementById("best").innerText = "Best: " + best;
    document.getElementById("status").innerText = "💀 GAME OVER";
  }

  drawPaddle();
  drawBall();

  requestAnimationFrame(update);
}

// controls
window.addEventListener("keydown", (e) => {
  if (!paddle || !running) return;

  if (e.key === "ArrowLeft" && paddle.x > 0) paddle.x -= paddle.speed;
  if (e.key === "ArrowRight" && paddle.x < canvas.width - paddle.w) paddle.x += paddle.speed;
});