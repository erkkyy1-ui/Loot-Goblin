const backgroundMusic = new Audio("audio/theme.wav");

backgroundMusic.loop = true;
backgroundMusic.volume = 0.6;

function startMusic() {
    backgroundMusic.play().catch(() => {});
}

document.addEventListener("click", startMusic);

let musicFade;

function setMusicVolume(target) {
    clearInterval(musicFade);

    musicFade = setInterval(() => {
        const difference = target - backgroundMusic.volume;

        if (Math.abs(difference) < 0.02) {
            backgroundMusic.volume = target;
            clearInterval(musicFade);
        } else {
            backgroundMusic.volume += difference * 0.1;
        }
    }, 50);
}