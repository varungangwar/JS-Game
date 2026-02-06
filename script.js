const boardSize = 20;
const gameBoard = document.getElementById("game-board");
const scoreDisplay = document.getElementById("score");
const gameOverScreen = document.getElementById("game-over");

let snake = [
  { x: 10, y: 10 }, //snake's head will start from here 
  { x: 9, y: 10 }, //starting position will be horizontal and moving towards right
  { x: 8, y: 10 }  //snake's tail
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
  cells.forEach(cell => cell.className = "cell");  // Clear previous snake and food positions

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
function moveSnake() { 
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
    // check that the food should not be generated on the snake's body
    // valid = !snake.some(
    //    segment => segment.x === food.x && segment.y === food.y
    //  );
    valid = true;
    // Check if food is on snake body
    for (let i = 0; i < snake.length; i++) {
      if (snake[i].x === food.x && snake[i].y === food.y) {
        valid = false;   // Invalid → regenerate
        break;
      }
    }  
  }
}
function changeDirection(event) {  // will only work when any of the key is pressed.
  const key = event.key;

  if (key === "ArrowUp" && direction.y === 0) {
    direction = { x: 0, y: -1 };
  } else if (key === "ArrowDown" && direction.y === 0) {
    direction = { x: 0, y: 1 };
  } else if (key === "ArrowLeft" && direction.x === 0) {
    direction = { x: -1, y: 0 };
  } else if (key === "ArrowRight" && direction.x === 0) {
    direction = { x: 1, y: 0 };
  }
}
function startGame() {
  createBoard();
  generateFood();
  draw();
  gameInterval = setInterval(moveSnake, speed);
}
function endGame() {
  clearInterval(gameInterval);
  gameOverScreen.classList.remove("hidden");
}
function restartGame() {
  snake = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 }
  ];
  direction = { x: 1, y: 0 };
  score = 0;
  scoreDisplay.textContent = score;
  gameOverScreen.classList.add("hidden");
  startGame();
}
document.addEventListener("keydown", changeDirection);
startGame();