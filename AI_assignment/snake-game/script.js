
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreEl = document.getElementById("score");
const highScoreEl = document.getElementById("highScore");

const overlay = document.getElementById("gameOverlay");
const overlayTitle = document.getElementById("overlayTitle");
const overlayMessage = document.getElementById("overlayMessage");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const restartBtn = document.getElementById("restartBtn");

const box = 20;
const tileCount = canvas.width / box;

let snake;
let food;
let direction;
let nextDirection;
let score = 0;
let highScore = Number(localStorage.getItem("snakeHighScore")) || 0;

let gameInterval = null;
let gameRunning = false;
let gameOver = false;

highScoreEl.textContent = highScore;


// Initialize the game
function initializeGame() {
    snake = [
        { x: 200, y: 200 },
        { x: 180, y: 200 },
        { x: 160, y: 200 }
    ];

    direction = "RIGHT";
    nextDirection = "RIGHT";

    score = 0;
    scoreEl.textContent = score;

    gameOver = false;
    gameRunning = false;

    createFood();
    drawGame();

    overlay.style.display = "flex";
    overlayTitle.textContent = "Snake Game";
    overlayMessage.textContent = "Press Start to play!";
    startBtn.textContent = "Start Game";

    pauseBtn.textContent = "Pause";
}


// Create food at a random position
function createFood() {
    do {
        food = {
            x: Math.floor(Math.random() * tileCount) * box,
            y: Math.floor(Math.random() * tileCount) * box
        };
    } while (snake.some(segment =>
        segment.x === food.x && segment.y === food.y
    ));
}


// Draw the game
function drawGame() {
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 1;

    for (let i = 0; i <= canvas.width; i += box) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
    }

    // Draw snake
    snake.forEach((segment, index) => {
        ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";

        ctx.fillRect(
            segment.x + 1,
            segment.y + 1,
            box - 2,
            box - 2
        );
    });

    // Draw food
    ctx.fillStyle = "#ef4444";
    ctx.beginPath();
    ctx.arc(
        food.x + box / 2,
        food.y + box / 2,
        box / 2 - 2,
        0,
        Math.PI * 2
    );
    ctx.fill();
}


// Move the snake
function moveSnake() {
    direction = nextDirection;

    const head = { ...snake[0] };

    if (direction === "UP") head.y -= box;
    if (direction === "DOWN") head.y += box;
    if (direction === "LEFT") head.x -= box;
    if (direction === "RIGHT") head.x += box;

    // Check wall collision
    if (
        head.x < 0 ||
        head.y < 0 ||
        head.x >= canvas.width ||
        head.y >= canvas.height
    ) {
        endGame();
        return;
    }

    const eatingFood = head.x === food.x && head.y === food.y;

    // Check collision with the snake's body.
    // The tail moves away if the snake is not eating.
    const body = eatingFood ? snake : snake.slice(0, -1);

    const hitSelf = body.some(segment =>
        segment.x === head.x && segment.y === head.y
    );

    if (hitSelf) {
        endGame();
        return;
    }

    snake.unshift(head);

    // Eat food and grow
    if (eatingFood) {
        score += 10;
        scoreEl.textContent = score;

        if (score > highScore) {
            highScore = score;
            highScoreEl.textContent = highScore;
            localStorage.setItem("snakeHighScore", highScore);
        }

        createFood();
    } else {
        snake.pop();
    }

    drawGame();
}


// Start the game
function startGame() {
    if (gameRunning || gameOver) return;

    gameRunning = true;
    overlay.style.display = "none";
    pauseBtn.textContent = "Pause";

    gameInterval = setInterval(moveSnake, 120);
}


// Pause the game
function pauseGame() {
    if (!gameRunning) return;

    clearInterval(gameInterval);
    gameInterval = null;
    gameRunning = false;

    overlay.style.display = "flex";
    overlayTitle.textContent = "Paused";
    overlayMessage.textContent = "Press Resume to continue!";
    startBtn.textContent = "Resume";
    pauseBtn.textContent = "Resume";
}


// End the game
function endGame() {
    clearInterval(gameInterval);
    gameInterval = null;

    gameRunning = false;
    gameOver = true;

    overlay.style.display = "flex";
    overlayTitle.textContent = "Game Over!";
    overlayMessage.textContent = `Your score: ${score}`;
    startBtn.textContent = "Play Again";
}


// Change direction
function changeDirection(newDirection) {
    const opposite = {
        UP: "DOWN",
        DOWN: "UP",
        LEFT: "RIGHT",
        RIGHT: "LEFT"
    };

    if (newDirection !== opposite[direction]) {
        nextDirection = newDirection;
    }
}


// Keyboard controls
document.addEventListener("keydown", (event) => {
    const keys = {
        ArrowUp: "UP",
        ArrowDown: "DOWN",
        ArrowLeft: "LEFT",
        ArrowRight: "RIGHT"
    };

    if (keys[event.key]) {
        event.preventDefault();
        changeDirection(keys[event.key]);
    }

    if (event.key === " ") {
        event.preventDefault();

        if (gameOver) return;

        if (gameRunning) {
            pauseGame();
        } else {
            startGame();
        }
    }
});


// Button controls
document.getElementById("upBtn").addEventListener("click", () => {
    changeDirection("UP");
});

document.getElementById("downBtn").addEventListener("click", () => {
    changeDirection("DOWN");
});

document.getElementById("leftBtn").addEventListener("click", () => {
    changeDirection("LEFT");
});

document.getElementById("rightBtn").addEventListener("click", () => {
    changeDirection("RIGHT");
});


// Game buttons
startBtn.addEventListener("click", () => {
    if (gameOver) {
        initializeGame();
    }

    startGame();
});

pauseBtn.addEventListener("click", () => {
    if (gameRunning) {
        pauseGame();
    } else {
        startGame();
    }
});

restartBtn.addEventListener("click", () => {
    clearInterval(gameInterval);
    gameInterval = null;
    initializeGame();
});


// Initialize when page loads
initializeGame();
