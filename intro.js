(function () {
    const intro = document.createElement("div");

    intro.id = "studio-intro";

    intro.innerHTML = `
        <div class="studio-content">
            <div class="intro-studio-name">
                BAD MOOD<br>DRAGON
            </div>
            <div class="studio-line"></div>
            <div class="studio-label">STUDIO</div>
        </div>
    `;

    const style = document.createElement("style");

    style.textContent = `
        #studio-intro {
            position: fixed;
            inset: 0;
            background: #050505;
            z-index: 999999;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: opacity 1s ease;
            cursor: pointer;
        }

        .studio-content {
            text-align: center;
            opacity: 0;
            animation: studioReveal 1.5s ease forwards;
        }

                    #studio-intro .intro-studio-name {
    font-family: Georgia, serif;
    font-size: clamp(32px, 7vw, 76px);
    font-weight: bold;
    letter-spacing: 8px;
    line-height: 1.15;
    color: #d4af37;
    text-shadow: 0 0 25px #d4af3740;
}

        .studio-line {
            width: 65%;
            height: 1px;
            background: #d4af37;
            margin: 24px auto;
        }

        .studio-label {
            font-family: Georgia, serif;
            font-size: 18px;
            letter-spacing: 14px;
            color: #e8d5a3;
        }

        @keyframes studioReveal {
            from {
                opacity: 0;
                transform: scale(0.95);
            }

            to {
                opacity: 1;
                transform: scale(1);
            }
        }
    `;

    document.head.appendChild(style);
    document.body.appendChild(intro);

    let finished = false;

    function endIntro() {
        if (finished) return;

        finished = true;
        intro.style.opacity = "0";
	intro.style.pointerEvents = "none";

        document.removeEventListener("keydown", skipIntro, true);

        setTimeout(() => {
            intro.remove();
            style.remove();
        }, 1000);
    }

    function skipIntro(e) {
        e.preventDefault();
        e.stopImmediatePropagation();
        endIntro();
    }

    intro.addEventListener("click", endIntro);

    document.addEventListener("keydown", skipIntro, true);

    setTimeout(endIntro, 4000);
})();