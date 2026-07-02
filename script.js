let wrongToastTimer;

function hideAll() {
    const pages = document.querySelectorAll(".page");
    pages.forEach((page) => page.classList.remove("active"));
}

function nextPage(pageNumber) {
    hideAll();

    const page = document.getElementById("page" + pageNumber);
    if (page) {
        page.classList.add("active");
    }
}

function wrong() {
    const errorSound = document.getElementById("error-sound");
    if (errorSound) {
        errorSound.currentTime = 0;
        errorSound.play().catch(() => {});
    }

    const toast = document.getElementById("wrong-toast");
    if (toast) {
        toast.classList.add("show");
        clearTimeout(wrongToastTimer);
        wrongToastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 1500);
    }
}

function confetti() {
    const colors = ["#ff2d75", "#6c63ff", "#ffd700", "#ff6ec7", "#7873f5", "#00c853"];

    for (let i = 0; i < 80; i++) {
        const piece = document.createElement("div");
        piece.className = "confetti-piece";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDuration = Math.random() * 2 + 2 + "s";
        piece.style.animationDelay = Math.random() * 1.5 + "s";
        piece.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
        document.body.appendChild(piece);

        setTimeout(() => piece.remove(), 5000);
    }
}

function finish() {
    hideAll();
    document.getElementById("finish").classList.add("active");

    const music = document.getElementById("music");
    if (music) {
        music.play().catch(() => {
            console.log("Tarayıcı otomatik oynatmayı engelledi. Play tuşuna basabilirsin.");
        });
    }

    confetti();
}

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("#gallery img").forEach((img, index) => {
        img.addEventListener("error", () => {
            img.src = `images/${index + 1}.svg`;
        });
    });
});
