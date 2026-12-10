// LOOT GOBLIN
// FLOORS 1-5: THE CELLARS

// PIXEL SPRITE RENDERER

function drawCellarPixels(ctx, pixels, colors, scale) {
    const width = Math.max(...pixels.map(row => row.length));
    const height = pixels.length;

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < pixels[y].length; x++) {
            const pixel = pixels[y][x];

            if (pixel === "." || !colors[pixel]) continue;

            ctx.fillStyle = colors[pixel];

            ctx.fillRect(
                x * scale - width * scale / 2,
                y * scale - height * scale / 2,
                scale,
                scale
            );
        }
    }
}


// GIANT RAT

function drawGiantRat(ctx, enemy, player) {

    const step = Math.floor(Date.now() / 100) % 2;

    const pixels = [
        "....................",
        ".....OO......OO.....",
        "....OBBO....OBBO....",
        "...OBBBBBBBBBBO.....",
        "..OBHHBBBBBBBBBO....",
        ".OBBBBBBBBBBBBBBO...",
        "OBEBBBBBBBBBBBBBO...",
        "ONBBBBBBBBBBBBBBO.P.",
        ".ONBBBBBBBBBBBBO..P.",
        "..OWBBBBBBBBBBO..PP.",
        "...OOOOOOOOOOOPPP...",
        "....OBO...OBO.......",
        step === 0
            ? "...OOO.....OOO......"
            : ".....OO...OO........"
    ];

    const colors = {
        O: "#302421",
        B: "#796052",
        H: "#a58a76",
        E: "#f4d2a2",
        N: "#211b1b",
        W: "#e6ddd1",
        P: "#c28b92"
    };

    ctx.save();

    ctx.translate(
        enemy.x,
        enemy.y + step
    );

    ctx.scale(player.x < enemy.x ? 1 : -1, 1);

    drawCellarPixels(
        ctx, pixels, colors, 2
    );

    ctx.restore();
}


// SEWER SLIME

function drawSewerSlime(ctx, enemy, player) {

    const bounce = Math.sin(Date.now() / 160);

    const pixels = [
        "................",
        "......OOOO......",
        "....OOGGGGOO....",
        "...OGHHGGGGGO...",
        "..OGHHHGGGGGGO..",
        "..OGGGGGGGGGGO..",
        ".OGGEEGGEEGGGGO.",
        ".OGGEEGGEEGGGGO.",
        ".OGGGGGGGGGGGGO.",
        "OGGGGGMMGGGGGGGO",
        "OGSSGGGGGGGGSSGO",
        ".OOOOOOOOOOOOOO."
    ];

    const colors = {
        O: "#304b17",
        G: "#79b92e",
        H: "#c4ed70",
        E: "#263b18",
        M: "#426d20",
        S: "#548b22"
    };

    ctx.save();

    ctx.translate(
        enemy.x,
        enemy.y - Math.abs(bounce) * 4
    );

    ctx.scale(
        1 - bounce * 0.12,
        1 + bounce * 0.15
    );

    drawCellarPixels(
        ctx, pixels, colors, 2.3
    );

    ctx.restore();
}


// CAVE BAT

function drawCaveBat(ctx, enemy, player) {

    const flap = Math.floor(Date.now() / 120) % 2;

    const wingsUp = [
        "OO................OO",
        "OPPO............OPPO",
        "OPPPPO........OPPPPO",
        ".OPPPPO......OPPPPO.",
        ".OPPPPPO....OPPPPPO.",
        "..OPPPPOO..OOPPPPO..",
        "...OPPPOBOOBOOPPO...",
        "....OOOBBBBBBOOO....",
        "......OBEBEBO.......",
        "......OBBBBBO.......",
        ".......OWWO.........",
        "........OO.........."
    ];

    const wingsDown = [
        "....................",
        ".......O..O.........",
        "......OBOOBO........",
        ".....OBBBBBBO.......",
        "OOOOOOBEBEBOOOOOOOOO",
        "OPPPPPOBBBOPPPPPPPPO",
        ".OPPPPOWWOOPPPPPPPO.",
        "..OPPPOOOOOPPPPPPO..",
        "...OPPO....OPPPPO...",
        "....OO......OOO.....",
        "....................",
        "...................."
    ];

    const colors = {
        O: "#211729",
        P: "#784586",
        B: "#4a305b",
        E: "#ffd34d",
        W: "#e5dce7"
    };

    ctx.save();

    ctx.translate(
        enemy.x,
        enemy.y - 5 +
        Math.sin(Date.now() / 150) * 3
    );

    drawCellarPixels(
        ctx,
        flap === 0 ? wingsUp : wingsDown,
        colors,
        2
    );

    ctx.restore();
}


// RABID RAT

function drawRabidRat(ctx, enemy, player) {

    const step = Math.floor(Date.now() / 65) % 2;

    const pixels = [
        "....................",
        "....OO.......OO.....",
        "...OSSO.....OSSO....",
        "..OSSSSSSSSSSSO.....",
        ".OSHHSSSSSSSSSSO....",
        "OSRSSSSSSSSSSSSSO...",
        "OSRSSSSSSSSSSSSSO...",
        "ONSSSSSSSSSSSSSSO.P.",
        ".OWWSSSSSSSSSSSO..P.",
        "..OWFSSSSSSSSSO..PP.",
        "...OOOOOOOOOOOPPP...",
        "....OSO...OSO.......",
        step === 0
            ? "...OOO.....OOO......"
            : ".....OO...OO........"
    ];

    const colors = {
        O: "#222126",
        S: "#57545c",
        H: "#85818b",
        R: "#ff3838",
        N: "#161419",
        W: "#eee8dc",
        F: "#ffffff",
        P: "#9e626e"
    };

    ctx.save();

    ctx.translate(
        enemy.x,
        enemy.y + step * 2
    );

    ctx.scale(player.x < enemy.x ? 1 : -1, 1);

    drawCellarPixels(
        ctx, pixels, colors, 2
    );

    ctx.restore();
}


// RATMAN

function drawRatman(ctx, enemy, player) {

    const step = Math.floor(Date.now() / 130) % 2;

    const pixels = [
        "....................",
        "....OO....OO........",
        "...OBBO..OBBO.......",
        "...OBBBBBBBBO.......",
        "..OBHBBBBBBBO.......",
        "..OBEBBBEBO.........",
        "...OBBBBBBO......S..",
        "....ONNBO.......SS..",
        ".....OWO.......SS...",
        "...OOLLOOO....SS....",
        "..OBLLLLLBO..SS.....",
        "..OBLLDLLBO.SS......",
        "...OLLDLLOOBB.......",
        "...OLLGGLOOBB.......",
        "...OOOOOOO..........",
        "....ODDDO......P....",
        "....ODOBO.....PP....",
        "....OBOBO....PP.....",
        step === 0
            ? "...OOO.OOOPPP......."
            : "....OO.OOOOPP......."
    ];

    const colors = {
        O: "#30221c",
        B: "#89684c",
        H: "#b18a62",
        E: "#e6b34e",
        N: "#251a17",
        W: "#e9e0cd",
        L: "#73502d",
        D: "#47382c",
        G: "#c49a45",
        S: "#bfc8ce",
        P: "#ad7477"
    };

    ctx.save();

    ctx.translate(
        enemy.x,
        enemy.y + step
    );

    ctx.scale(player.x < enemy.x ? -1 : 1, 1);

    drawCellarPixels(
        ctx, pixels, colors, 2.2
    );

    ctx.restore();
}


// CELLARS ENEMY SELECTOR

function drawCellarEnemy(ctx, enemy, player) {

    switch (enemy.species) {

        case "giant-rat":
            drawGiantRat(ctx, enemy, player);
            break;

        case "sewer-slime":
            drawSewerSlime(ctx, enemy, player);
            break;

        case "cave-bat":
            drawCaveBat(ctx, enemy, player);
            break;

        case "rabid-rat":
            drawRabidRat(ctx, enemy, player);
            break;

        case "ratman":
            drawRatman(ctx, enemy, player);
            break;

        default:
            drawGiantRat(ctx, enemy, player);
            break;
    }
}