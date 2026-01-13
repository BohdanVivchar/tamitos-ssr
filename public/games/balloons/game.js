const canvas = document.getElementById('balloon-canvas');
const ctx = canvas.getContext('2d');
const startBtn = document.getElementById('start-btn');
const levelSpan = document.getElementById('level');
const timerSpan = document.getElementById('timer');
const resultDiv = document.getElementById('result');

let level = 1;
let balloonsCount = 3;
let roundTime = 0;
let timerInterval = null;
let spawnTimeout = null;
let gameActive = false;
let lastCompletionType = null;
let isFirstRound = true;
let balloonsCaught = 0;
let balloonsFlown = 0;

const BALLOON_COLORS = ['red', 'blue', 'yellow'];
const BALLOON_WIDTH = 70;
const BALLOON_HEIGHT = 100;

let balloons = [];
let particles = [];

const RESULT_MESSAGES = {
    caught: [
        "Great job! You caught all the balloons! 🎉",
        "Excellent! All balloons captured! 🏆",
        "Perfect catch! You're amazing! ⭐",
        "Fantastic! 100% success rate! 🌟"
    ],
    flyaway: [
        "Nice! You let all the balloons fly away! 🎈",
        "Well done! All balloons escaped! ✨",
        "Great release! All balloons are free! 🦅",
        "Impressive! Perfect flyaway! 🚀"
    ],
    partial: [
        "Good effort! You caught some balloons! 👍",
        "Nice work! Keep improving! 💪",
        "Good try! Next time catch more! 🎯",
        "Not bad! You're getting better! 📈"
    ],
    timeout: [
        "Time's up! Try again! ⏰",
        "Out of time! Give it another shot! 🔄",
        "Time ran out! You got this next time! 💨",
        "Clock's up! Ready for another round? ⏳"
    ]
};

class Balloon {
    constructor(x, y, color, duration) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.duration = duration;
        this.elapsed = 0;
        this.caught = false;
        this.width = BALLOON_WIDTH;
        this.height = BALLOON_HEIGHT;
    }

    update(deltaTime) {
        this.elapsed += deltaTime;
        const progress = this.elapsed / this.duration;
        this.y = canvas.height - BALLOON_HEIGHT - 10 - progress * (canvas.height + 100);
    }

    isOutOfBounds() {
        return this.y < -this.height;
    }

    draw() {
        // Draw balloon body
        const balloonX = this.x + this.width / 2;
        const balloonY = this.y + this.height * 0.4;
        const balloonRadius = this.width * 0.45;

        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.ellipse(balloonX, balloonY, balloonRadius, balloonRadius * 1.2, 0, 0, Math.PI * 2);
        ctx.fill();

        // Add shine
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.beginPath();
        ctx.ellipse(balloonX - balloonRadius * 0.3, balloonY - balloonRadius * 0.3, balloonRadius * 0.3, balloonRadius * 0.4, -Math.PI / 6, 0, Math.PI * 2);
        ctx.fill();

        // Draw knot
        ctx.fillStyle = this.color === 'yellow' ? '#d4a000' : (this.color === 'red' ? '#8b0000' : '#00008b');
        ctx.beginPath();
        ctx.ellipse(balloonX, balloonY + balloonRadius * 1.2, 4, 6, 0, 0, Math.PI * 2);
        ctx.fill();

        // Draw string
        ctx.strokeStyle = '#666';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(balloonX, balloonY + balloonRadius * 1.2 + 6);

        const stringLength = this.height * 0.5;
        for (let i = 0; i < 10; i++) {
            const t = i / 10;
            const stringY = balloonY + balloonRadius * 1.2 + 6 + t * stringLength;
            const stringX = balloonX + Math.sin(t * Math.PI * 2) * 3;
            ctx.lineTo(stringX, stringY);
        }
        ctx.stroke();
    }

    contains(px, py) {
        return px >= this.x && px <= this.x + this.width &&
               py >= this.y && py <= this.y + this.height;
    }
}

class Particle {
    constructor(x, y, type = 'smoke') {
        this.x = x;
        this.y = y;
        this.type = type;

        if (type === 'smoke') {
            this.vx = (Math.random() - 0.5) * 4;
            this.vy = (Math.random() - 0.5) * 4;
            this.life = 1;
            this.size = Math.random() * 15 + 10;
        } else if (type === 'miss') {
            this.vx = (Math.random() - 0.5) * 2;
            this.vy = (Math.random() - 0.5) * 2;
            this.life = 1;
            this.size = Math.random() * 3 + 2;
            this.alpha = 0.8;
        }
    }

    update(deltaTime) {
        this.x += this.vx;
        this.y += this.vy;
        this.life -= deltaTime * 2;

        if (this.type === 'smoke') {
            this.vy += 0.1;
        } else if (this.type === 'miss') {
            this.vy += 0.05;
        }
    }

    draw() {
        if (this.type === 'smoke') {
            ctx.fillStyle = `rgba(180, 180, 180, ${this.life * 0.5})`;
            ctx.beginPath();
            const radius = Math.max(0, this.size * this.life);
            ctx.arc(this.x, this.y, radius, 0, Math.PI * 2);
            ctx.fill();
        } else if (this.type === 'miss') {
            ctx.fillStyle = `rgba(255, 100, 100, ${this.life * 0.6})`;
            ctx.beginPath();
            const radius = Math.max(0, this.size);
            ctx.arc(this.x, this.y, radius, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    isAlive() {
        return this.life > 0;
    }
}

function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomBalloonColor() {
    return BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)];
}

function getRandomMessage(type) {
    const messages = RESULT_MESSAGES[type] || RESULT_MESSAGES.timeout;
    return messages[Math.floor(Math.random() * messages.length)];
}

function spawnBalloons(count) {
    balloons = [];
    particles = [];
    balloonsCaught = 0;
    balloonsFlown = 0;

    const speedMultiplier = Math.floor(level / 2);
    const minDuration = Math.max(4, 6 - speedMultiplier * 0.3);
    const maxDuration = Math.max(6, 10 - speedMultiplier * 0.3);

    const baseInterval = 1500;
    const levelMultiplier = Math.max(0.4, 1 - (level - 1) * 0.08);
    const spawnInterval = baseInterval * levelMultiplier;

    function spawnNextBalloon() {
        if (!gameActive) return;

        const spawnCount = Math.min(randomInt(1, 2), count);

        for (let i = 0; i < spawnCount; i++) {
            let left = randomInt(10, canvas.width - BALLOON_WIDTH - 10);
            const color = getRandomBalloonColor();
            const duration = randomInt(minDuration * 10, maxDuration * 10) / 10;

            balloons.push(new Balloon(left, canvas.height - BALLOON_HEIGHT - 10, color, duration));
        }

        if (gameActive) {
            spawnTimeout = setTimeout(spawnNextBalloon, spawnInterval);
        }
    }

    spawnNextBalloon();
}

function determineCompletionType() {
    if (balloonsFlown === 0 && balloonsCaught > 0) {
        lastCompletionType = "caught";
    } else if (balloonsCaught === 0 && balloonsFlown > 0) {
        lastCompletionType = "flyaway";
    } else if (balloonsCaught > 0 && balloonsFlown > 0) {
        lastCompletionType = "partial";
    } else {
        lastCompletionType = "timeout";
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Update and draw balloons
    for (let i = balloons.length - 1; i >= 0; i--) {
        const balloon = balloons[i];
        balloon.update(0.016);
        balloon.draw();

        if (balloon.isOutOfBounds() && !balloon.caught) {
            balloonsFlown++;
            balloons.splice(i, 1);
        }
    }

    // Update and draw particles
    for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];
        particle.update(0.016);
        particle.draw();

        if (!particle.isAlive()) {
            particles.splice(i, 1);
        }
    }

    // Draw custom crosshair cursor
    if (mouseX >= 0 && mouseY >= 0) {
        drawCrosshair(mouseX, mouseY);
    }

    if (gameActive) {
        requestAnimationFrame(animate);
    }
}

function startRound() {
    gameActive = true;
    resultDiv.textContent = '';
    roundTime = randomInt(10, 15);
    timerSpan.textContent = `Time: ${roundTime}`;
    levelSpan.textContent = `Level: ${level}`;
    startBtn.disabled = true;
    spawnBalloons(balloonsCount);
    animate();

    let timeLeft = roundTime;
    timerInterval = setInterval(() => {
        timeLeft -= 1;
        timerSpan.textContent = `Time: ${timeLeft}`;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            gameActive = false;
            if (spawnTimeout) {
                clearTimeout(spawnTimeout);
                spawnTimeout = null;
            }
            endRound(false);
        }
    }, 1000);
}

function endRound(balloonsDone) {
    gameActive = false;
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    if (spawnTimeout) {
        clearTimeout(spawnTimeout);
        spawnTimeout = null;
    }

    // Clear canvas
    balloons = [];
    particles = [];
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    startBtn.disabled = false;

    determineCompletionType();
    let completionType = lastCompletionType || 'timeout';
    const message = getRandomMessage(completionType);
    const shouldShowNextLevel = completionType === 'caught';

    resultDiv.textContent = `${message} ${shouldShowNextLevel ? 'Next level!' : ''}`;
    lastCompletionType = null;
}

canvas.addEventListener('click', (event) => {
    if (!gameActive) return;

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    let hitBalloon = false;

    for (let i = balloons.length - 1; i >= 0; i--) {
        const balloon = balloons[i];
        if (balloon.contains(x, y) && !balloon.caught) {
            balloon.caught = true;
            balloonsCaught++;
            hitBalloon = true;

            // Create smoke particles
            for (let j = 0; j < 12; j++) {
                particles.push(new Particle(balloon.x + BALLOON_WIDTH / 2, balloon.y + BALLOON_HEIGHT / 2, 'smoke'));
            }

            balloons.splice(i, 1);
            break;
        }
    }

    // If missed, create miss particles
    if (!hitBalloon) {
        for (let j = 0; j < 8; j++) {
            particles.push(new Particle(x, y, 'miss'));
        }
    }
});

// Draw custom crosshair cursor
function drawCrosshair(x, y) {
    if (!gameActive) return;

    ctx.save();
    ctx.strokeStyle = '#ff0000';
    ctx.lineWidth = 2;
    ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
    ctx.shadowBlur = 3;

    // Outer circle
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.stroke();

    // Inner circle
    ctx.beginPath();
    ctx.arc(x, y, 2, 0, Math.PI * 2);
    ctx.fill();

    // Crosshair lines
    ctx.beginPath();
    ctx.moveTo(x - 25, y);
    ctx.lineTo(x - 10, y);
    ctx.moveTo(x + 10, y);
    ctx.lineTo(x + 25, y);
    ctx.moveTo(x, y - 25);
    ctx.lineTo(x, y - 10);
    ctx.moveTo(x, y + 10);
    ctx.lineTo(x, y + 25);
    ctx.stroke();

    ctx.restore();
}

let mouseX = -100;
let mouseY = -100;

canvas.addEventListener('mousemove', (event) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = event.clientX - rect.left;
    mouseY = event.clientY - rect.top;
});

canvas.addEventListener('mouseleave', () => {
    mouseX = -100;
    mouseY = -100;
});

// Hide default cursor on canvas
canvas.style.cursor = 'none';

startBtn.addEventListener('click', () => {
    if (!isFirstRound) {
        level += 1;
        if (level % 2 === 0) {
            balloonsCount = Math.min(balloonsCount + 1, 10);
        }
    }
    isFirstRound = false;
    startRound();
});

// Enable the start button immediately
startBtn.disabled = false;
console.log('Game ready to start');