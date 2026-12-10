let isPaused = false;

const pauseMenu = document.getElementById("pause-menu");

function pauseGame() {
    isPaused = true;
    pauseMenu.hidden = false;
}

function resumeGame() {
    isPaused = false;
    pauseMenu.hidden = true;
    controlsMenu.hidden = true;
    settingsMenu.hidden = true;
}function togglePause() {
    if (isPaused) {
        resumeGame();
    } else {
        pauseGame();
    }
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !e.repeat && playing) {
    togglePause();
}
});

document.getElementById("resume-button")
    .addEventListener("click", resumeGame);

document.getElementById("exit-run-button")
    .addEventListener("click", () => {

        const confirmed = confirm(
            "Abandon your current dungeon run?"
        );

        if (!confirmed) return;

        resumeGame();

        playing = false;
        gameScreen.hidden = true;
        menu.hidden = false;
    });

const controlsMenu =
    document.getElementById("controls-menu");

document.getElementById("controls-button")
    .addEventListener("click", () => {
        pauseMenu.hidden = true;
        controlsMenu.hidden = false;
    });

document.getElementById("controls-back-button")
    .addEventListener("click", () => {
        controlsMenu.hidden = true;
        pauseMenu.hidden = false;
    });
const settingsMenu =
    document.getElementById("settings-menu");

document.getElementById("settings-button")
    .addEventListener("click", () => {
        pauseMenu.hidden = true;
        settingsMenu.hidden = false;
    });

document.getElementById("settings-back-button")
    .addEventListener("click", () => {
        settingsMenu.hidden = true;
        pauseMenu.hidden = false;
    });