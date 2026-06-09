// 游戏常量
const GRID_SIZE = 20;
const TILE_COUNT = 20;
const GAME_SPEED = 100;

// 游戏状态
let snake = [{x: 10, y: 10}];
let food = generateFood();
let direction = {x: 0, y: 0};
let lastDirection = {x: 0, y: 0};
let gameOver = false;
let score = 0;
let isPaused = true;

// 初始化游戏
function initGame() {
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    const startButton = document.getElementById('startButton');
    
    // 游戏主循环
    function gameLoop() {
        if (gameOver || isPaused) return;
        
        setTimeout(() => {
            updateSnake();
            drawGame(ctx);
            gameLoop();
        }, GAME_SPEED);
    }
    
    // 键盘控制
    document.addEventListener('keydown', changeDirection);
    
    // 开始按钮事件
    startButton.addEventListener('click', () => {
        isPaused = false;
        startButton.style.display = 'none';
        gameLoop();
    });
}

// 更新蛇的位置
function updateSnake() {
    const head = {x: snake[0].x + direction.x, y: snake[0].y + direction.y};
    
    // 检查碰撞
    if (
        head.x < 0 || head.x >= TILE_COUNT || 
        head.y < 0 || head.y >= TILE_COUNT ||
        snake.some(segment => segment.x === head.x && segment.y === head.y)
    ) {
        gameOver = true;
        alert('游戏结束! 得分: ' + score);
        return;
    }
    
    snake.unshift(head);
    
    // 检查是否吃到食物
    if (head.x === food.x && head.y === food.y) {
        score += 10;
        food = generateFood();
    } else {
        snake.pop();
    }
    
    lastDirection = {...direction};
}

// 绘制游戏
function drawGame(ctx) {
    // 清空画布
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, GRID_SIZE * TILE_COUNT, GRID_SIZE * TILE_COUNT);
    
    // 绘制暂停状态
    if (isPaused) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(0, 0, GRID_SIZE * TILE_COUNT, GRID_SIZE * TILE_COUNT);
        ctx.fillStyle = '#fff';
        ctx.font = '30px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('点击开始按钮开始游戏', GRID_SIZE * TILE_COUNT / 2, GRID_SIZE * TILE_COUNT / 2);
        return;
    }
    
    // 绘制蛇
    ctx.fillStyle = '#4CAF50';
    snake.forEach(segment => {
        ctx.fillRect(segment.x * GRID_SIZE, segment.y * GRID_SIZE, GRID_SIZE, GRID_SIZE);
    });
    
    // 绘制食物
    ctx.fillStyle = '#F44336';
    ctx.fillRect(food.x * GRID_SIZE, food.y * GRID_SIZE, GRID_SIZE, GRID_SIZE);
    
    // 绘制分数
    ctx.fillStyle = '#333';
    ctx.font = '20px Arial';
    ctx.fillText('分数: ' + score, 10, 30);
}

// 生成食物
function generateFood() {
    let newFood;
    
    while (!newFood || snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        newFood = {
            x: Math.floor(Math.random() * TILE_COUNT),
            y: Math.floor(Math.random() * TILE_COUNT)
        };
    }
    
    return newFood;
}

// 改变方向
function changeDirection(e) {
    // 防止180度转向
    if (e.key === 'ArrowUp' && lastDirection.y !== 1) {
        direction = {x: 0, y: -1};
    } else if (e.key === 'ArrowDown' && lastDirection.y !== -1) {
        direction = {x: 0, y: 1};
    } else if (e.key === 'ArrowLeft' && lastDirection.x !== 1) {
        direction = {x: -1, y: 0};
    } else if (e.key === 'ArrowRight' && lastDirection.x !== -1) {
        direction = {x: 1, y: 0};
    }
}

// 启动游戏
window.onload = initGame;