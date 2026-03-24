const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const grid = 20;
const tileCount = 20;

let snake = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 }
];

let velocityX = 1;
let velocityY = 0;

let food = {
    x: 5,
    y: 5
};

let score = 0;
let speed = 120;

const scoreDisplay = document.getElementById("score");
const highScoreDisplay = document.getElementById("highScore");

let highScore = localStorage.getItem("snakeHighScore") || 0;
highScoreDisplay.textContent = highScore;

const eatSound = new Audio("sounds/eat.wav");
const gameOverSound = new Audio("sounds/gameover.wav");

let gameLoop = setInterval(updateGame, speed);

document.addEventListener("keydown", changeDirection);

document.getElementById("restartBtn").addEventListener("click", restartGame);

function updateGame() {

    let head = {
        x: snake[0].x + velocityX,
        y: snake[0].y + velocityY
    };

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {

        score++;
        scoreDisplay.textContent = score;

        eatSound.play();

        food = {
            x: Math.floor(Math.random() * tileCount),
            y: Math.floor(Math.random() * tileCount)
        };

        if (speed > 60) {
            speed -= 5;
            clearInterval(gameLoop);
            gameLoop = setInterval(updateGame, speed);
        }

    } else {
        snake.pop();
    }

    if (
        head.x < 0 ||
        head.x >= tileCount ||
        head.y < 0 ||
        head.y >= tileCount ||
        snakeCollision()
    ) {
        gameOver();
        return;
    }

    drawGame();
}

function snakeCollision() {
    for (let i = 1; i < snake.length; i++) {
        if (snake[i].x === snake[0].x && snake[i].y === snake[0].y) {
            return true;
        }
    }
    return false;
}

function drawGame() {

    ctx.fillStyle = "#020617";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ef4444";
    ctx.fillRect(food.x * grid, food.y * grid, grid - 2, grid - 2);

    snake.forEach((segment, index) => {

        ctx.fillStyle = "#22c55e";
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#22c55e";

        ctx.fillRect(segment.x * grid, segment.y * grid, grid - 2, grid - 2);
    });

    ctx.shadowBlur = 0;
}

function changeDirection(e) {

    if (e.key === "ArrowUp" && velocityY === 0) {
        velocityX = 0;
        velocityY = -1;
    }

    if (e.key === "ArrowDown" && velocityY === 0) {
        velocityX = 0;
        velocityY = 1;
    }

    if (e.key === "ArrowLeft" && velocityX === 0) {
        velocityX = -1;
        velocityY = 0;
    }

    if (e.key === "ArrowRight" && velocityX === 0) {
        velocityX = 1;
        velocityY = 0;
    }
}

function gameOver() {

    clearInterval(gameLoop);

    gameOverSound.play();

    if (score > highScore) {
        highScore = score;
        localStorage.setItem("snakeHighScore", highScore);
        highScoreDisplay.textContent = highScore;
    }

    alert("Game Over !");
}

function restartGame() {

    snake = [
        { x: 10, y: 10 },
        { x: 9, y: 10 },
        { x: 8, y: 10 }
    ];

    velocityX = 1;
    velocityY = 0;

    score = 0;
    scoreDisplay.textContent = score;

    speed = 120;

    food = {
        x: 5,
        y: 5
    };

    clearInterval(gameLoop);
    gameLoop = setInterval(updateGame, speed);
}