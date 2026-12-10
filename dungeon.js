
const dungeonLayouts = [
    {
        name: "The Storage Room",
        objects: [
            ["crate", 0.20, 0.20],
            ["crate", 0.26, 0.20],
            ["barrel", 0.20, 0.30],
            ["barrel", 0.80, 0.75],
            ["crate", 0.86, 0.75]
        ]
    },
    {
        name: "The Pillar Chamber",
        objects: [
            ["pillar", 0.30, 0.30],
            ["pillar", 0.70, 0.30],
            ["pillar", 0.30, 0.70],
            ["pillar", 0.70, 0.70]
        ]
    },
    {
        name: "The Abandoned Cellar",
        objects: [
            ["barrel", 0.20, 0.25],
            ["barrel", 0.26, 0.25],
            ["crate", 0.75, 0.70],
            ["crate", 0.81, 0.70],
            ["rubble", 0.50, 0.25]
        ]
    },
    {
        name: "The Crossroads",
        objects: [
            ["pillar", 0.40, 0.25],
            ["pillar", 0.40, 0.38],
            ["pillar", 0.60, 0.62],
            ["pillar", 0.60, 0.75]
        ]
    },
    {
        name: "The Forgotten Vault",
        objects: [
            ["crate", 0.20, 0.75],
            ["pillar", 0.50, 0.25],
            ["pillar", 0.50, 0.75],
            ["barrel", 0.80, 0.25],
            ["barrel", 0.86, 0.25]
        ]
    },
    {
        name: "The Ruins",
        objects: [
            ["rubble", 0.25, 0.30],
            ["rubble", 0.75, 0.70],
            ["pillar", 0.70, 0.25],
            ["crate", 0.30, 0.75]
        ]
    }
];

let dungeonObjects = [];
let dungeonStones = [];
let dungeonMoss = [];
let dungeonName = "";
let previousLayout = -1;

function generateDungeon(width, height, bossRoom = false) {

    dungeonObjects = [];
    dungeonStones = [];
    dungeonMoss = [];

    let layoutIndex;

    do {
        layoutIndex = Math.floor(
            Math.random() * dungeonLayouts.length
        );
    } while (layoutIndex === previousLayout);

    previousLayout = layoutIndex;

    const layout = dungeonLayouts[layoutIndex];

    dungeonName = bossRoom
        ? "Ratastrophe's Lair"
        : layout.name;

    if (!bossRoom) {
        for (const object of layout.objects) {
            dungeonObjects.push({
                type: object[0],
                x: object[1] * width,
                y: object[2] * height,
                size: object[0] === "pillar" ? 42 : 32
            });
        }
    }

    const stoneColors = [
        "#393832",
        "#3e3c35",
        "#434039",
        "#37362f",
        "#47433a",
        "#403d36"
    ];

    for (let y = 0; y < height; y += 28) {
        for (let x = -48; x < width; x += 48) {

            const offset = (y / 28) % 2 === 0
                ? 0 : 24;

            dungeonStones.push({
                x: x + offset,
                y: y,
                color: stoneColors[
                    Math.floor(
                        Math.random() * stoneColors.length
                    )
                ],
                cracked: Math.random() < 0.08
            });
        }
    }

    for (let i = 0; i < 45; i++) {
        dungeonMoss.push({
            x: 30 + Math.random() * (width - 60),
            y: 30 + Math.random() * (height - 60),
            size: 3 + Math.random() * 9
        });
    }
}

function drawDungeonEnvironment(ctx, width, height) {
    ctx.save();

    // STONE FLOOR

    ctx.fillStyle = "#24231f";
    ctx.fillRect(0, 0, width, height);

    for (const stone of dungeonStones) {

        ctx.fillStyle = stone.color;

        ctx.fillRect(
            stone.x + 1,
            stone.y + 1,
            46,
            26
        );

        ctx.fillStyle = "#ffffff08";

        ctx.fillRect(
            stone.x + 2,
            stone.y + 2,
            44,
            2
        );

        if (stone.cracked) {
            ctx.strokeStyle = "#26251f";
            ctx.lineWidth = 1;

            ctx.beginPath();
            ctx.moveTo(stone.x + 12, stone.y + 3);
            ctx.lineTo(stone.x + 20, stone.y + 12);
            ctx.lineTo(stone.x + 16, stone.y + 18);
            ctx.lineTo(stone.x + 25, stone.y + 26);
            ctx.stroke();
        }
    }

    // MOSS

    for (const moss of dungeonMoss) {
        ctx.fillStyle = "#535d353d";

        ctx.fillRect(
            moss.x,
            moss.y,
            moss.size,
            moss.size / 2
        );
    }

    // OUTER STONE WALLS

    ctx.fillStyle = "#24221e";

    ctx.fillRect(0, 0, width, 26);
    ctx.fillRect(0, height - 26, width, 26);
    ctx.fillRect(0, 0, 26, height);
    ctx.fillRect(width - 26, 0, 26, height);

    ctx.fillStyle = "#655d4e";

    for (let x = 0; x < width; x += 44) {
        ctx.fillRect(x + 2, 2, 40, 20);

        ctx.fillRect(
            x + 2,
            height - 22,
            40,
            20
        );
    }

    for (let y = 26; y < height - 26; y += 36) {
        ctx.fillRect(2, y + 2, 20, 32);

        ctx.fillRect(
            width - 22,
            y + 2,
            20,
            32
        );
    }

    // WALL SHADOWS

    ctx.fillStyle = "#00000035";

    ctx.fillRect(26, 26, width - 52, 10);
    ctx.fillRect(26, 26, 10, height - 52);

    // ENVIRONMENT OBJECTS

    for (const object of dungeonObjects) {
        drawDungeonObject(ctx, object);
    }

    // TORCHES

    drawDungeonTorch(ctx, width * 0.20, 30);
    drawDungeonTorch(ctx, width * 0.80, 30);

    drawDungeonTorch(
        ctx,
        width * 0.20,
        height - 30
    );

    drawDungeonTorch(
        ctx,
        width * 0.80,
        height - 30
    );

    ctx.restore();
}

function drawDungeonObject(ctx, object) {

    const x = object.x;
    const y = object.y;
    const s = object.size;

    ctx.save();
    ctx.translate(x, y);

    // OBJECT SHADOW

    ctx.fillStyle = "#00000055";
    ctx.fillRect(-s / 2 + 5, -s / 2 + 7, s, s);

    if (object.type === "crate") {

        ctx.fillStyle = "#34251b";
        ctx.fillRect(-s / 2, -s / 2, s, s);

        ctx.fillStyle = "#80552e";
        ctx.fillRect(-s / 2 + 3, -s / 2 + 3, s - 6, s - 6);

        ctx.strokeStyle = "#b58b50";
        ctx.lineWidth = 3;

        ctx.strokeRect(
            -s / 2 + 4,
            -s / 2 + 4,
            s - 8,
            s - 8
        );

        ctx.beginPath();
        ctx.moveTo(-s / 2 + 5, -s / 2 + 5);
        ctx.lineTo(s / 2 - 5, s / 2 - 5);
        ctx.stroke();

    } else if (object.type === "barrel") {

        ctx.fillStyle = "#35271e";
        ctx.fillRect(-14, -16, 28, 32);

        ctx.fillStyle = "#895b34";
        ctx.fillRect(-11, -14, 22, 28);

        ctx.fillStyle = "#b0824d";
        ctx.fillRect(-7, -13, 4, 26);

        ctx.fillStyle = "#47433c";
        ctx.fillRect(-14, -9, 28, 4);
        ctx.fillRect(-14, 7, 28, 4);

        ctx.fillStyle = "#bd9259";
        ctx.fillRect(-10, -16, 20, 4);

    } else if (object.type === "pillar") {

        ctx.fillStyle = "#2d2b26";
        ctx.fillRect(-21, -21, 42, 42);

        ctx.fillStyle = "#706b60";
        ctx.fillRect(-18, -18, 36, 36);

        ctx.fillStyle = "#938b7a";
        ctx.fillRect(-18, -18, 36, 5);
        ctx.fillRect(-18, -18, 5, 36);

        ctx.fillStyle = "#504b43";
        ctx.fillRect(12, -13, 6, 31);
        ctx.fillRect(-13, 12, 31, 6);

        ctx.strokeStyle = "#575249";
        ctx.strokeRect(-11, -11, 22, 22);

    } else if (object.type === "rubble") {

        ctx.fillStyle = "#777064";
        ctx.fillRect(-14, -8, 14, 12);

        ctx.fillStyle = "#575349";
        ctx.fillRect(2, -13, 12, 16);

        ctx.fillStyle = "#918777";
        ctx.fillRect(-5, 5, 17, 9);
    }

    ctx.restore();
}

function drawDungeonTorch(ctx, x, y) {

    const flicker =
        Math.sin(Date.now() / 100 + x) * 5;

    const radius = 95 + flicker;

    const glow = ctx.createRadialGradient(
        x, y, 3,
        x, y, radius
    );

    glow.addColorStop(0, "#ffad3538");
    glow.addColorStop(0.5, "#ff8c1718");
    glow.addColorStop(1, "#ff8c1700");

    ctx.fillStyle = glow;

    ctx.fillRect(
        x - radius,
        y - radius,
        radius * 2,
        radius * 2
    );

    ctx.fillStyle = "#39291d";
    ctx.fillRect(x - 3, y, 6, 13);

    ctx.fillStyle = "#c45c19";
    ctx.fillRect(x - 6, y - 12, 12, 13);

    ctx.fillStyle = "#ffad32";
    ctx.fillRect(x - 4, y - 14, 8, 12);

    ctx.fillStyle = "#ffe69a";
    ctx.fillRect(x - 2, y - 9, 4, 7);
}
