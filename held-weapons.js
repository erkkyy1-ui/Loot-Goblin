function drawHeldWeapon(ctx, player, facingX, attackFlash) {
    const id = player.weapon;
    if (id === "fists") return;

    const direction = facingX < 0 ? -1 : 1;
    const bob = player.moving
        ? Math.sin(Date.now() / 90) * 3
        : Math.sin(Date.now() / 250) * 1.5;

    let angle = Math.PI / 6;
    let thrust = 0;

    const ranged = weapons[id]?.ranged;

    const light = [
        "dagger", "twin-daggers",
        "venom-fang", "broken-bottle",
        "spear", "pitchfork"
    ];

    const heavy = [
        "axe", "hammer", "iron-mace",
        "morningstar", "executioners-axe",
        "gravekeepers-scythe"
    ];

    if (attackFlash > 0) {
        const progress = Math.max(0,
            Math.min(1, 1 - attackFlash / 0.15));
        const swing = Math.sin(progress * Math.PI);

        if (ranged) {
            angle = Math.PI / 2;
            thrust = -swing * 5;
        } else if (light.includes(id)) {
            angle = Math.PI / 2;
            thrust = swing * 20;
        } else if (heavy.includes(id)) {
            angle = -1.5 + progress * 3.5;
        } else {
            angle = -0.8 + progress * 2.8;
        }
    } else {
        angle += Math.sin(Date.now() / 180) * 0.08;
    }

    ctx.save();

    ctx.translate(
        player.x + direction * 23,
        player.y + 8 + bob
    );

    ctx.scale(direction, 1);
    ctx.translate(thrust, 0);
    ctx.rotate(angle);

    function pixel(x, y, w, h, color) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, w, h);
    }

    function handle(length = 12) {
        pixel(-2, 2, 5, length, "#51351f");
        pixel(-1, 2, 2, length, "#ad7543");
    }

    function blade(length, width, color, edge, guard) {
        handle(10);
        pixel(-width / 2, -length,
            width, length + 2, color);
        pixel(-width / 2, -length,
            2, length, edge);
        pixel(-width / 2 + 2, -length - 3,
            width - 4, 3, edge);
        pixel(-width / 2 - 3, 0,
            width + 6, 4, guard);
        pixel(-3, 11, 7, 3, guard);
    }

    function shaft(length) {
        pixel(-2, -length, 5,
            length + 14, "#654326");
        pixel(-1, -length, 2,
            length + 12, "#b78248");
    }

    function staff(color, glow, length) {
        shaft(length);
        pixel(-7, -length - 5, 15, 13, color);
        pixel(-4, -length - 8, 9, 19, color);
        pixel(-3, -length - 3, 7, 9, glow);
        pixel(-5, -length + 9, 11, 4, "#d4ad54");

        if (attackFlash > 0) {
            ctx.save();
            ctx.globalAlpha = 0.4;
            pixel(-10, -length - 10, 21, 23, glow);
            ctx.restore();
        }
    }

    switch (id) {

        case "dagger":
            blade(13, 6, "#aab8c5",
                "#e8edf2", "#c79a43");
            break;

        case "sword":
            blade(24, 8, "#aab8c5",
                "#ffffff", "#d4a84f");
            break;

        case "axe":
            shaft(23);
            pixel(-10, -26, 25, 15, "#48515c");
            pixel(-12, -24, 27, 11, "#aab8c5");
            pixel(10, -22, 5, 8, "#e2e8f0");
            break;

        case "club":
            shaft(18);
            pixel(-6, -25, 13, 23, "#80502e");
            pixel(-4, -23, 5, 18, "#bd8c54");
            pixel(-5, -19, 12, 3, "#51351f");
            break;

        case "broken-bottle":
            handle(8);
            pixel(-5, -15, 11, 18, "#719b68");
            pixel(-5, -21, 4, 8, "#9ed88c");
            pixel(3, -19, 3, 7, "#9ed88c");
            pixel(-2, -12, 3, 10, "#d0efba");
            break;

        case "rusty-cleaver":
            handle(12);
            pixel(-3, -21, 17, 23, "#a77b59");
            pixel(10, -21, 4, 23, "#d4c5ac");
            pixel(6, -17, 4, 4, "#68412e");
            break;

        case "pitchfork":
            shaft(32);
            pixel(-9, -33, 19, 5, "#b7b7b7");
            pixel(-9, -46, 4, 15, "#d5d5d5");
            pixel(-1, -48, 4, 17, "#d5d5d5");
            pixel(6, -46, 4, 15, "#d5d5d5");
            break;

        case "iron-mace":
            shaft(23);
            pixel(-9, -31, 19, 17, "#515963");
            pixel(-6, -34, 13, 23, "#929ba5");
            pixel(-4, -30, 4, 15, "#d4dce3");
            break;

        case "twin-daggers":
            ctx.save();
            ctx.translate(-7, 3);
            ctx.rotate(-0.3);
            blade(15, 6, "#a8d8c2",
                "#e8fff4", "#8a7043");
            ctx.restore();

            ctx.save();
            ctx.translate(8, -2);
            ctx.rotate(0.3);
            blade(15, 6, "#a8d8c2",
                "#e8fff4", "#8a7043");
            ctx.restore();
            break;

        case "morningstar":
            shaft(24);
            pixel(-9, -33, 19, 19, "#9ba5ae");
            pixel(-3, -39, 7, 8, "#dce2e8");
            pixel(-3, -16, 7, 8, "#dce2e8");
            pixel(-15, -27, 8, 7, "#dce2e8");
            pixel(9, -27, 8, 7, "#dce2e8");
            break;

        case "executioners-axe":
            shaft(30);
            pixel(-15, -36, 34, 22, "#647c9c");
            pixel(-18, -32, 37, 14, "#aab8d4");
            pixel(15, -35, 5, 20, "#e3edff");
            break;

        case "venom-fang":
            blade(19, 8, "#79ed38",
                "#d6ff9c", "#405c25");
            pixel(4, -14, 3, 5, "#4eaf22");
            break;

        case "gravekeepers-scythe":
            shaft(34);
            pixel(-3, -38, 27, 7, "#8398bd");
            pixel(17, -34, 9, 8, "#b5cce8");
            pixel(23, -28, 5, 11, "#e1edff");
            break;

        case "bloodletter":
            blade(29, 9, "#bd2638",
                "#ff6570", "#71313d");
            pixel(1, -25, 3, 20, "#ff3548");
            break;

        case "goblin-kings-blade":
            blade(33, 12, "#8458cf",
                "#d5b3ff", "#d4ad54");
            pixel(-2, -22, 5, 5, "#b4ef48");
            pixel(-2, -12, 5, 5, "#b4ef48");
            break;

        case "apprentices-staff":
            staff("#477eaa", "#82c8ff", 32);
            break;

        case "emberwood-staff":
            staff("#a84221", "#ff7838", 35);
            break;

        case "bonecaster":
            shaft(34);
            pixel(-2, -34, 5, 40, "#d9e4c8");
            pixel(-9, -44, 19, 15, "#e9e6ce");
            pixel(-6, -39, 5, 5, "#34312d");
            pixel(3, -39, 5, 5, "#34312d");
            pixel(-4, -29, 10, 5, "#b9b6a0");
            break;

        case "the-hollow-star":
            staff("#7040b5", "#a66bff", 39);
            pixel(-3, -55, 7, 27, "#d4b1ff");
            pixel(-13, -45, 27, 7, "#d4b1ff");
            pixel(-3, -45, 7, 7, "#ffffff");
            break;

        case "the-last-attempt":
            blade(35, 12, "#c3cbd1",
                "#f1e9c8", "#ffb52e");
            pixel(0, -30, 3, 26, "#a82b35");
            pixel(-2, 0, 5, 4, "#b52d38");
            break;

        case "hammer":
            shaft(23);
            pixel(-12, -30, 27, 17, "#515963");
            pixel(-10, -28, 23, 12, "#aab8c5");
            pixel(-10, -28, 4, 12, "#e2e8f0");
            break;

        case "spear":
            shaft(35);
            pixel(-5, -44, 11, 14, "#aab8c5");
            pixel(-2, -49, 5, 8, "#e2e8f0");
            break;

        default:
            if (ranged) {
                staff("#654326",
                    weapons[id]?.color || "#ffffff", 32);
            } else {
                blade(22, 8,
                    weapons[id]?.color || "#aab8c5",
                    "#ffffff", "#c79a43");
            }
            break;
    }

    ctx.restore();
}