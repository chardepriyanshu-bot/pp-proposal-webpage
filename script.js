
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

function startExperience() {
    document.getElementById("welcome").classList.remove("active");
    document.getElementById("proposal").classList.add("active");

    music.play().then(() => {
        musicBtn.textContent = "♫ Music On";
    }).catch(() => {
        musicBtn.textContent = "♫ Play Music";
    });
}

musicBtn.addEventListener("click", () => {
    if (music.paused) {
        music.play().then(() => {
            musicBtn.textContent = "♫ Music On";
        }).catch(() => {
            musicBtn.textContent = "♫ Play Music";
        });
    } else {
        music.pause();
        musicBtn.textContent = "♫ Music Off";
    }
});

let noCount = 0;

function sayNo() {
    noCount++;

    const messages = [
        "Are you sure? 🥺",
        "Give my heart one more chance ❤️",
        "I promise to make you smile! 🌹",
        "It's okay, your answer matters. ❤️"
    ];

    const btn = document.getElementById("noBtn");
    btn.textContent = messages[Math.min(noCount - 1, messages.length - 1)];
}

function sayYes() {
    document.getElementById("proposal").classList.remove("active");
    document.getElementById("celebration").classList.add("active");

    for (let i = 0; i < 35; i++) {
        setTimeout(createHeart, i * 100);
    }
}

function toggleLetter() {
    document.getElementById("letter").classList.toggle("show");
}

function showSurprise() {
    document.getElementById("surprise").classList.toggle("show");
}

function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = ["❤️", "💕", "💗", "🌹"][Math.floor(Math.random() * 4)];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (4 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 8000);
}

setInterval(createHeart, 900);
