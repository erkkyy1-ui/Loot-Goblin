function drawHeldWeapon(ctx, player, facingX, attackFlash) {    if (player.weapon === "fists") return;

    const direction = facingX < 0 ? -1 : 1;
    const bob = player.moving
        ? Math.sin(Date.now() / 90) * 3
        : Math.sin(Date.now() / 250) * 1.5;

    ctx.save();

    ctx.translate(
        player.x + direction * 23,
        player.y + 8 + bob
    );

    ctx.scale(direction, 1);
let angle = Math.PI / 6;
let thrust = 0;

if (attackFlash > 0) {
    const progress = 1 - attackFlash / 0.15;
    const swing = Math.sin(progress * Math.PI);

    switch (player.weapon) {
        case "dagger":
            thrust = swing * 20;
            angle = Math.PI / 2;
            break;

        case "sword":
            angle = -0.8 + progress * 2.8;
            break;

        case "axe":
            angle = -1.5 + progress * 3.5;
            break;

        case "hammer":
            angle = -1.8 + progress * 3.8;
            break;
    }
} else {
    angle += Math.sin(Date.now() / 180) * 0.08;
}

ctx.translate(thrust, 0);
ctx.rotate(angle);
    function pixel(x, y, w, h, color) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, w, h);
    }

    switch (player.weapon) {

        case "sword":
            pixel(0, -18, 6, 22, "#343840");
            pixel(2, -20, 4, 20, "#cbd5e1");
            pixel(2, -18, 2, 16, "#ffffff");
            pixel(-4, 0, 14, 4, "#d4a84f");
            pixel(1, 4, 4, 8, "#75482b");
            break;

        case "dagger":
            pixel(0, -10, 4, 14, "#aab8c5");
            pixel(0, -10, 2, 12, "#e8edf2");
            pixel(-3, 4, 10, 3, "#c79a43");
            pixel(0, 7, 4, 5, "#75482b");
            break;

        case "axe":
            pixel(0, -18, 5, 32, "#56351e");
            pixel(1, -18, 2, 30, "#ad7543");
            pixel(-8, -22, 22, 15, "#48515c");
            pixel(-10, -20, 24, 10, "#aab8c5");
            pixel(10, -18, 4, 6, "#e2e8f0");
            break;

        case "hammer":
            pixel(0, -14, 5, 28, "#80502e");
            pixel(-10, -24, 26, 14, "#515963");
            pixel(-8, -22, 22, 10, "#aab8c5");
            pixel(-8, -22, 4, 10, "#e2e8f0");
            break;
    }

    ctx.restore();
}