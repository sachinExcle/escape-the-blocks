
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let player = { x: 180, y: 550, width: 40, height: 40, speed: 5 };
let blocks = [];
let keys = {};
let gameOver = false;
let score = 0;

document.addEventListener("keydown", (e) => keys[e.key] = true);
document.addEventListener("keyup", (e) => keys[e.key] = false);
canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    if (clickX < canvas.width / 2) player.x -= player.speed * 3;
    else player.x += player.speed * 3;
});

function drawPlayer() {
    ctx.fillStyle = "cyan";
    ctx.fillRect(player.x, player.y, player.width, player.height);
}

function drawBlocks() {
    ctx.fillStyle = "red";
    blocks.forEach(b => ctx.fillRect(b.x, b.y, b.width, b.height));
}

function updateBlocks() {
    for (let b of blocks) b.y += 3;
    blocks = blocks.filter(b => b.y < canvas.height);
}

function spawnBlock() {
    const size = 40;
    const x = Math.floor(Math.random() * (canvas.width - size));
    blocks.push({ x, y: -size, width: size, height: size });
}

function detectCollision() {
    for (let b of blocks) {
        if (player.x < b.x + b.width &&
            player.x + player.width > b.x &&
            player.y < b.y + b.height &&
            player.y + player.height > b.y) {
            gameOver = true;
        }
    }
}

function update() {
    if (keys["ArrowLeft"]) player.x -= player.speed;
    if (keys["ArrowRight"]) player.x += player.speed;
    player.x = Math.max(0, Math.min(canvas.width - player.width, player.x));

    if (!gameOver) {
        updateBlocks();
        detectCollision();
        if (Math.random() < 0.02) spawnBlock();
        score++;
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawPlayer();
    drawBlocks();
    ctx.fillStyle = "white";
    ctx.fillText("Score: " + score, 10, 20);
    if (gameOver) {
        ctx.fillStyle = "yellow";
        ctx.font = "30px Arial";
        ctx.fillText("Game Over!", 120, 300);
    }
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();
