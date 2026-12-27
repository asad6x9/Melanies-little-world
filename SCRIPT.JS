let pets = 0;

function petMel() {
    pets++;

    document.getElementById("counter").textContent =
        "Mel has received " + pets + " pets! ♡";

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.textContent = "❤";

    heart.style.left = Math.random() * 90 + "vw";
    heart.style.top = "65vh";

    document.body.appendChild(heart);

    setTimeout(function () {
        heart.remove();
    }, 1500);
}
function surprise() {
    const messages = [
        "Mel is pawsitively perfect! 🐾",
        "Mel deserves all the treats in the world!",
        "A little queen with a big personality. 👑",
        "Warning: Extremely adorable cat detected!",
        "Behind every beautiful artist is a beautiful cat. ♡"
    ];

    const random = Math.floor(Math.random() * messages.length);

    document.getElementById("message").textContent =
        messages[random];
}
function openLetter() {
    const letter = document.getElementById("secretLetter");

    if (letter.style.display === "block") {
        letter.style.display = "none";
    } else {
        letter.style.display = "block";
    }
}
let hiddenMel = Math.floor(Math.random() * 3);
let treats = 0;
let gameWon = false;

function findMel(box) {
    if (gameWon) return;

    const boxes = document.querySelectorAll(".boxes button");
    const message = document.getElementById("gameMessage");

    if (box === hiddenMel) {
        boxes[box].textContent = "🐱";
        message.textContent = "You found Mel! 🎉";

        treats++;
        gameWon = true;
        celebrate();
        playMeow();
        document.getElementById("treatScore").textContent =
            "Treats earned: " + treats + " 🐟";
    } else {
        boxes[box].textContent = "🧶";
        message.textContent = "Oops! Try another box!";
    }
}

function resetGame() {
    hiddenMel = Math.floor(Math.random() * 3);
    gameWon = false;

    document.querySelectorAll(".boxes button").forEach(function(box) {
        box.textContent = "📦";
    });

    document.getElementById("gameMessage").textContent =
        "Choose a box!";
}
function celebrate() {
    const colors = ["#ff69b4", "#ffd700", "#9370db",
                    "#87ceeb", "#98fb98"];

    for (let i = 0; i < 80; i++) {
        const confetti = document.createElement("div");

        confetti.className = "confetti";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.background =
        colors[Math.floor(Math.random() * colors.length)];

        document.body.appendChild(confetti);

        setTimeout(function() {
            confetti.remove();
        }, 3000);
    }
}
window.addEventListener("load", function() {
    const loader = document.getElementById("loadingScreen");

    setTimeout(function() {
        loader.style.opacity = "0";

        setTimeout(function() {
            loader.style.display = "none";
        }, 500);

    }, 2000);
});
function playMeow() {
    const sound = new Audio("meow2.mp3");
    sound.volume = 0.5;
    sound.play().catch(console.error);
}
function toggleTheme() {
    document.body.classList.toggle("darkMode");

    const button = document.getElementById("themeToggle");

    if (document.body.classList.contains("darkMode")) {
        button.textContent = "☀️ Light Mode";
    } else {
        button.textContent = "🌙 Night Mode";
    }
}
const canvas = document.getElementById("drawingCanvas");
const ctx = canvas.getContext("2d", {
    willReadFrequently: true
});
const brushColor = document.getElementById("brushColor");

canvas.width = 650;
canvas.height = 350;

let drawing = false;
let erasing = false;

function getPosition(e) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: (e.clientX - rect.left) * canvas.width / rect.width,
        y: (e.clientY - rect.top) * canvas.height / rect.height
    };
}

canvas.addEventListener("pointerdown", function(e) {
    drawing = true;
    canvas.setPointerCapture(e.pointerId);

    const pos = getPosition(e);

    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
});

canvas.addEventListener("pointermove", function(e) {
    if (!drawing) return;

    const pos = getPosition(e);

    ctx.strokeStyle = erasing ? "white" : brushColor.value;
    ctx.lineWidth = erasing ? 25 : Number(document.getElementById("brushSize").value);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
});

canvas.addEventListener("pointerup", function() {
    drawing = false;
});

canvas.addEventListener("pointercancel", function() {
    drawing = false;
});

brushColor.addEventListener("input", function() {
    erasing = false;
});

function eraseArt() {
    erasing = true;
}

function clearArt() {
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function saveArt() {
    const link = document.createElement("a");
    link.download = "Mels-Artwork.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
}

clearArt();
let artHistory = [];
let redoHistory = [];

canvas.addEventListener("pointerdown", function() {
    artHistory.push(ctx.getImageData(
        0, 0, canvas.width, canvas.height
    ));

    redoHistory = [];

    if (artHistory.length > 20) {
        artHistory.shift();
    }
});

function undoArt() {
    if (artHistory.length > 0) {
        redoHistory.push(ctx.getImageData(
            0, 0, canvas.width, canvas.height
        ));

        ctx.putImageData(artHistory.pop(), 0, 0);
    }
}

function redoArt() {
    if (redoHistory.length > 0) {
        artHistory.push(ctx.getImageData(
            0, 0, canvas.width, canvas.height
        ));

        ctx.putImageData(redoHistory.pop(), 0, 0);
    }
}
function setColor(color) {
    brushColor.value = color;
    erasing = false;
}
let selectedStamp = "";

function setStamp(stamp) {
    selectedStamp = stamp;
    erasing = false;
}

canvas.addEventListener("pointerdown", function(e) {
    if (selectedStamp === "") return;

    drawing = false;

    const pos = getPosition(e);

    ctx.fillStyle = "black";
    ctx.font = "40px Segoe UI Emoji";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillText(selectedStamp, pos.x, pos.y);
});