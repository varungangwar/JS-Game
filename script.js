const boardSize = 20;
const gameBoard = document.getElementById("game-board");
const scoreDisplay = document.getElementById("score");
const gameOverScreen = document.getElementById("game-over");

let snake = [
  { x: 10, y: 10 }, // yaha se snake ki position start hogi   x---column y----row
  { x: 9, y: 10 }, // snake ka middle part  // snake will move horizontally right
  { x: 8, y: 10 }  // snake ki tail
];
let direction = { x: 1, y: 0 };
let food = {};
let score = 0;
let gameInterval;
let speed = 150;

function createBoard() {
  gameBoard.innerHTML = "";
  for (let i = 0; i < boardSize * boardSize; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    gameBoard.appendChild(cell);
  }
}
function draw() {
  const cells = document.querySelectorAll(".cell");
  cells.forEach(cell => cell.className = "cell");

  snake.forEach((segment, index) => {
    const cellIndex = segment.y * boardSize + segment.x;  //convert the 2d array into 1d index
    if (index === 0) {
      cells[cellIndex].classList.add("snake-head");
    } else {
      cells[cellIndex].classList.add("snake");
    }
  }); 
    const foodIndex = food.y * boardSize + food.x;
  cells[foodIndex].classList.add("food");
}
function moveSnake() { // used gpt for the formula
  const head = { 
    x: snake[0].x + direction.x,
    y: snake[0].y + direction.y
  };
  if (checkCollision(head)) {
    endGame();
    return;
  }
  snake.unshift(head);
  if (head.x === food.x && head.y === food.y) {
    score++;
    scoreDisplay.textContent = score;
    generateFood();
  } else {
    snake.pop();
  }
  draw();
}
function checkCollision(head) {
  if (
    head.x < 0 || 
    head.x >= boardSize || 
    head.y < 0 || 
    head.y >= boardSize
  ) {
    return true;
  }

  for (let segment of snake) {
    if (head.x === segment.x && head.y === segment.y) {
      return true;
    }
  }

  return false;
}

function generateFood() {
  let valid = false;
  while (!valid) {
    food = {
      x: Math.floor(Math.random() * boardSize),
      y: Math.floor(Math.random() * boardSize)
    };

    valid = !snake.some(
      segment => segment.x === food.x && segment.y === food.y
    );
  }
}