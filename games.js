/* =========================
   BEAT TAP GAME
========================= */

let beatCanvas = document.getElementById("beatCanvas");
let beatCtx = beatCanvas.getContext("2d");

let beatY = 0;
let beatSpeed = 4;
let beatScore = 0;
let beatRunning = false;

function startBeatGame() {
    if (beatRunning) return;

    beatRunning = true;
    beatY = 0;
    beatScore = 0;
    document.getElementById("beatScore").textContent = beatScore;

    beatLoop();
}

function beatLoop() {
    if (!beatRunning) return;

    beatCtx.clearRect(0, 0, 400, 300);

    beatCtx.fillStyle = "red";
    beatCtx.fillRect(0, 260, 400, 5);

    beatCtx.fillStyle = "black";
    beatCtx.fillRect(180, beatY, 40, 40);

    beatY += beatSpeed;

    if (beatY > 300) {
        beatY = 0;
    }

    requestAnimationFrame(beatLoop);
}

document.addEventListener("keydown", function (e) {
    if (e.code === "Space" && beatRunning) {
        if (beatY > 230 && beatY < 270) {
            beatScore++;
            document.getElementById("beatScore").textContent = beatScore;
            beatY = 0;
        }
    }
});


/* =========================
   REFLEX BASKETBALL GAME
========================= */

let basketCanvas = document.getElementById("basketCanvas");
let basketCtx = basketCanvas.getContext("2d");

let reflexY = 0;
let reflexSpeed = 3;
let reflexScore = 0;
let reflexRunning = false;

function startBasketballGame() {   // <-- matches your HTML
    reflexRunning = true;
    reflexY = 0;
    reflexSpeed = 3;
    reflexScore = 0;
    document.getElementById("basketScore").textContent = reflexScore;

    reflexLoop();
}

function reflexLoop() {
    if (!reflexRunning) return;

    basketCtx.clearRect(0, 0, 400, 300);

    basketCtx.beginPath();
    basketCtx.arc(200, reflexY, 20, 0, Math.PI * 2);
    basketCtx.fillStyle = "orange";
    basketCtx.fill();

    reflexY += reflexSpeed;

    if (reflexY > 320) {
        reflexY = 0;
    }

    requestAnimationFrame(reflexLoop);
}

basketCanvas.addEventListener("click", function (e) {
    if (!reflexRunning) return;

    let rect = basketCanvas.getBoundingClientRect();
    let mouseX = e.clientX - rect.left;
    let mouseY = e.clientY - rect.top;

    let dx = mouseX - 200;
    let dy = mouseY - reflexY;

    let distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < 20) {
        reflexScore++;
        document.getElementById("basketScore").textContent = reflexScore;

        reflexY = 0;
        reflexSpeed += 0.3;
    }
});


/* =========================
   PLANE GAME
========================= */

let planeCanvas = document.getElementById("planeCanvas");
let planeCtx = planeCanvas.getContext("2d");

let planeY = 150;
let planeVelocity = 0;
let planeGravity = 0.5;

let towers = [];
let planeScore = 0;
let planeRunning = false;

function startPlaneGame() {
    if (planeRunning) return;

    planeRunning = true;
    planeY = 150;
    planeVelocity = 0;
    towers = [];
    planeScore = 0;
    document.getElementById("planeScore").textContent = planeScore;

    planeLoop();
}

function createTower() {
    let gap = 120;
    let topHeight = Math.random() * 120 + 40;

    towers.push({
        x: 400,
        top: topHeight,
        bottom: topHeight + gap
    });
}

function planeLoop() {
    if (!planeRunning) return;

    planeCtx.clearRect(0, 0, 400, 300);

    planeVelocity += planeGravity;
    planeY += planeVelocity;

    planeCtx.fillStyle = "blue";
    planeCtx.fillRect(60, planeY, 30, 20);

    if (towers.length === 0 || towers[towers.length - 1].x < 250) {
        createTower();
    }

    for (let i = 0; i < towers.length; i++) {
        towers[i].x -= 2;

        planeCtx.fillStyle = "green";
        planeCtx.fillRect(towers[i].x, 0, 40, towers[i].top);
        planeCtx.fillRect(
            towers[i].x,
            towers[i].bottom,
            40,
            300 - towers[i].bottom
        );

        if (
            60 < towers[i].x + 40 &&
            90 > towers[i].x &&
            (planeY < towers[i].top ||
                planeY + 20 > towers[i].bottom)
        ) {
            planeRunning = false;
            return;
        }

        if (towers[i].x === 60) {
            planeScore++;
            document.getElementById("planeScore").textContent = planeScore;
        }
    }

    if (planeY < 0 || planeY > 280) {
        planeRunning = false;
        return;
    }

    requestAnimationFrame(planeLoop);
}

document.addEventListener("keydown", function (e) {
    if (e.code === "Space" && planeRunning) {
        planeVelocity = -8;
    }
});
