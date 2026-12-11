const deathScreen = document.getElementById("death-screen");

const deathMessages = [
    "Even greed has its limits.",
    "The dungeon claims another.",
    "Greed was your downfall.",
    "All that gold, and nowhere to spend it.",
    "The darkness grows hungry.",
    "Perhaps next time, Gribb.",
    "Not every treasure is worth dying for."
];

function showDeathScreen(stats = {}) {
    const message = Math.random() < 0.01
        ? "Skill issue."
        : deathMessages[
            Math.floor(Math.random() * deathMessages.length)
        ];

    document.getElementById("death-message").textContent = message;

    document.getElementById("death-floor").textContent =
        stats.floor ?? "—";

    document.getElementById("death-rooms").textContent =
        stats.rooms ?? "—";

    document.getElementById("death-kills").textContent =
        stats.kills ?? "—";

    document.getElementById("death-gold").textContent =
        stats.gold ?? "—";

    document.getElementById("death-time").textContent =
        stats.time ?? "—";

    document.getElementById("death-rarity").textContent =
        stats.rarity ?? "—";

    drawDeathGribb();

    deathScreen.hidden = false;
}

function drawDeathGribb() {
    const canvas = document.getElementById("death-gribb");
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, 64, 64);

    ctx.save();

    ctx.translate(32, 32);
    ctx.rotate(Math.PI / 2);

    drawGribbSprite(ctx, {
        x: 0,
        y: 0,
        moving: false
    }, 1);

    ctx.restore();
}

document.getElementById("death-home").addEventListener("click", () => {
    deathScreen.hidden = true;
    document.getElementById("main-menu").hidden = false;
});

document.getElementById("death-retry").addEventListener("click", () => {
    deathScreen.hidden = true;
    document.getElementById("main-menu").hidden = false;
    document.getElementById("play-button").click();
});