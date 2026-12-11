const homeCanvas = document.getElementById("home-art");
const homeCtx = homeCanvas.getContext("2d");

function drawHomeScene() {
    const ctx = homeCtx;
    const time = Date.now();

    ctx.clearRect(0, 0, 640, 640);
    ctx.imageSmoothingEnabled = false;

    function rect(x, y, w, h, color) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, w, h);
    }

    // DUNGEON ARCHWAY

    ctx.fillStyle = "#4b4938";
    ctx.beginPath();
    ctx.moveTo(115, 565);
    ctx.lineTo(115, 280);
    ctx.bezierCurveTo(115, 30, 525, 30, 525, 280);
    ctx.lineTo(525, 565);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#30332b";
    ctx.beginPath();
    ctx.moveTo(140, 565);
    ctx.lineTo(140, 280);
    ctx.bezierCurveTo(140, 65, 500, 65, 500, 280);
    ctx.lineTo(500, 565);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#090d09";
    ctx.beginPath();
    ctx.moveTo(175, 565);
    ctx.lineTo(175, 280);
    ctx.bezierCurveTo(175, 110, 465, 110, 465, 280);
    ctx.lineTo(465, 565);
    ctx.closePath();
    ctx.fill();

    // STONE DETAILS

    for (let y = 290; y < 560; y += 48) {
        rect(115, y, 60, 4, "#24271f");
        rect(465, y, 60, 4, "#24271f");

        rect(120, y + 5, 5, 36, "#62604a");
        rect(470, y + 5, 5, 36, "#62604a");
    }

    // DUNGEON FLOOR

    rect(75, 565, 490, 18, "#35372c");
    rect(55, 583, 530, 12, "#22271f");

    // TORCHES

    function torch(x, y) {
        const flicker = Math.sin(time / 85 + x) * 5;

        const glow = ctx.createRadialGradient(
            x, y, 5,
            x, y, 120 + flicker
        );

        glow.addColorStop(0, "#ffb52e66");
        glow.addColorStop(1, "#ffb52e00");

        ctx.fillStyle = glow;
        ctx.fillRect(x - 130, y - 130, 260, 260);

        rect(x - 8, y + 12, 16, 55, "#59402a");
        rect(x - 12, y + 10, 24, 12, "#30271d");

        ctx.fillStyle = "#d66b23";
        ctx.beginPath();
        ctx.moveTo(x - 23, y + 12);
        ctx.lineTo(x - 28, y - 10);
        ctx.lineTo(x - 8, y - 45 - flicker);
        ctx.lineTo(x + 2, y - 20);
        ctx.lineTo(x + 18, y - 35);
        ctx.lineTo(x + 26, y - 5);
        ctx.lineTo(x + 15, y + 12);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#ffb52e";
        ctx.beginPath();
        ctx.moveTo(x - 14, y + 10);
        ctx.lineTo(x - 17, y - 8);
        ctx.lineTo(x - 3, y - 32 - flicker);
        ctx.lineTo(x + 15, y - 5);
        ctx.lineTo(x + 10, y + 10);
        ctx.closePath();
        ctx.fill();

        rect(x - 5, y - 5, 10, 15, "#ffe69a");
    }

    torch(85, 285);
    torch(555, 285);

    // GRIBB'S SHADOW

    ctx.fillStyle = "#00000088";
    ctx.beginPath();
    ctx.ellipse(320, 558, 105, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    // GRIBB

    ctx.save();
    ctx.translate(320, 420);

    const bob = Math.floor(time / 500) % 2;

    ctx.translate(0, bob * 2);
    ctx.scale(5, 5);

    function p(x, y, w, h, color) {
        rect(x, y, w, h, color);
    }

    const outline = "#20251c";
    const skin = "#789b40";
    const light = "#a6c65c";
    const shade = "#4b692c";
    const leather = "#785034";
    const darkLeather = "#402b23";

    // RED CLOAK

    p(-15, -7, 30, 32, outline);
    p(-14, -6, 28, 30, "#601c28");
    p(-12, -5, 22, 28, "#a12e35");
    p(-11, -4, 5, 25, "#ce4946");
    p(8, 1, 5, 22, "#7c222d");

    // LEGS AND BOOTS

    p(-10, 15, 9, 13, outline);
    p(2, 15, 9, 13, outline);
    p(-9, 16, 7, 8, "#595341");
    p(3, 16, 7, 8, "#595341");
    p(-11, 24, 11, 4, darkLeather);
    p(2, 24, 11, 4, darkLeather);
    p(-10, 24, 8, 1, leather);
    p(3, 24, 8, 1, leather);

    // TUNIC

    p(-12, -7, 24, 25, outline);
    p(-11, -6, 22, 23, "#b69a69");
    p(-10, -5, 7, 20, "#d0b480");
    p(7, -4, 4, 19, "#8a7049");

    // ARMS

    p(-17, -5, 6, 19, outline);
    p(-16, -4, 4, 17, skin);
    p(-16, -3, 2, 12, light);

    p(11, -5, 6, 19, outline);
    p(12, -4, 4, 17, skin);
    p(14, 0, 2, 12, shade);

    // BELT

    p(-11, 11, 22, 4, darkLeather);
    p(-3, 10, 7, 6, "#d9ad4b");
    p(-1, 12, 3, 2, darkLeather);

    // SATCHEL STRAP

    for (let i = 0; i < 19; i++) {
        p(-10 + i, -5 + i, 3, 2, darkLeather);
        p(-10 + i, -5 + i, 1, 1, leather);
    }

    // LOOT SATCHEL

    p(9, 7, 14, 17, outline);
    p(10, 8, 12, 15, darkLeather);
    p(11, 9, 10, 12, leather);
    p(11, 9, 10, 5, "#a87545");
    p(14, 13, 4, 4, "#d9ad4b");

    // POINTED EARS

    p(-25, -24, 13, 5, outline);
    p(-22, -19, 11, 5, outline);
    p(-17, -14, 7, 4, outline);

    p(12, -24, 13, 5, outline);
    p(11, -19, 11, 5, outline);
    p(10, -14, 7, 4, outline);

    p(-24, -23, 12, 3, skin);
    p(-21, -19, 10, 4, skin);
    p(-16, -15, 6, 3, shade);

    p(12, -23, 12, 3, skin);
    p(11, -19, 10, 4, skin);
    p(10, -15, 6, 3, shade);

    p(-21, -21, 8, 2, "#c28b72");
    p(13, -21, 8, 2, "#c28b72");

    // HEAD

    p(-11, -29, 22, 25, outline);
    p(-14, -25, 28, 17, outline);
    p(-10, -28, 20, 23, skin);
    p(-13, -24, 26, 15, skin);

    p(-9, -27, 14, 4, light);
    p(-12, -23, 5, 11, light);
    p(9, -23, 4, 14, shade);
    p(-8, -9, 18, 4, shade);

    // EYEBROWS

    p(-10, -22, 8, 2, shade);
    p(3, -22, 8, 2, shade);

    // AMBER EYES

    p(-10, -20, 8, 6, outline);
    p(3, -20, 8, 6, outline);

    const blink = time % 4500 < 130;

    if (!blink) {
        p(-9, -19, 6, 4, "#eac65e");
        p(4, -19, 6, 4, "#eac65e");
        p(-6, -19, 2, 4, outline);
        p(7, -19, 2, 4, outline);
        p(-9, -19, 2, 1, "#fff2bb");
        p(4, -19, 2, 1, "#fff2bb");
    }

    // NOSE

    p(-2, -15, 5, 4, light);
    p(-1, -11, 5, 2, shade);

    // MISCHIEVOUS SMILE

    p(-6, -8, 14, 2, outline);
    p(6, -10, 2, 2, outline);
    p(4, -8, 2, 3, "#f5e8cb");

    // CLOAK COLLAR

    p(-12, -5, 24, 4, "#601c28");
    p(-11, -5, 22, 2, "#a12e35");
    p(-10, -4, 6, 2, "#ce4946");
    p(-1, -3, 4, 3, "#d9ad4b");

    ctx.restore();

    // SCATTERED GOLD

    for (let i = 0; i < 26; i++) {
        const x = 90 + (i * 73) % 465;
        const y = 568 + (i * 17) % 26;

        rect(x, y, 12, 5, "#8b642c");
        rect(x + 1, y, 10, 3, "#d4a647");

        if (Math.sin(time / 300 + i) > 0.95) {
            rect(x + 3, y - 2, 4, 4, "#fff0a0");
        }
    }

    requestAnimationFrame(drawHomeScene);
}

drawHomeScene();