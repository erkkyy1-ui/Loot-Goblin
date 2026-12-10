
const bossTypes = {
    ratastrophe: {
        bossNumber: 1,
        name: "Ratastrophe",
        species: "ratastrophe",
        health: 500,
        damage: 15,
        speed: 65,
        size: 160,
        gold: 150,
        color: "#66585c"
    }
};

// RATASTROPHE SPRITE

const ratSprite = document.createElement("canvas");
ratSprite.width = 80;
ratSprite.height = 64;

const rat = ratSprite.getContext("2d");

function ratShape(color, points) {
    rat.fillStyle = color;
    rat.beginPath();
    rat.moveTo(points[0][0], points[0][1]);

    for (let i = 1; i < points.length; i++) {
        rat.lineTo(points[i][0], points[i][1]);
    }

    rat.closePath();
    rat.fill();
}

function ratPixel(color, x, y, w, h) {
    rat.fillStyle = color;
    rat.fillRect(x, y, w, h);
}

function ratTail(points) {
    rat.lineJoin = "round";
    rat.lineCap = "round";

    const colors = ["#302229", "#a76469", "#d38b87"];
    const widths = [7, 5, 2];

    for (let i = 0; i < 3; i++) {
        rat.strokeStyle = colors[i];
        rat.lineWidth = widths[i];

        rat.beginPath();
        rat.moveTo(points[0][0], points[0][1]);

        for (let j = 1; j < points.length; j++) {
            rat.lineTo(points[j][0], points[j][1]);
        }

        rat.stroke();
    }
}

// MUTATED TAILS

ratTail([
    [25, 33], [14, 24], [8, 17],
    [8, 10], [13, 7], [19, 9],
    [20, 14], [16, 16]
]);

ratTail([
    [34, 25], [30, 16], [31, 7],
    [37, 3], [44, 4], [47, 9],
    [44, 13]
]);

ratTail([
    [18, 40], [7, 38], [3, 43],
    [4, 50], [10, 53], [15, 49]
]);

// SWORD EMBEDDED IN BACK

ratShape("#29252a", [
    [34, 28], [48, 5], [52, 7],
    [39, 32]
]);

ratShape("#b7c9d4", [
    [36, 27], [48, 8], [50, 9],
    [39, 29]
]);

ratShape("#e7edf0", [
    [37, 25], [48, 8], [49, 9],
    [38, 26]
]);

ratShape("#67412b", [
    [46, 9], [51, 1], [54, 3],
    [49, 11]
]);

ratShape("#d4a53b", [
    [43, 6], [55, 13], [53, 16],
    [41, 9]
]);

ratPixel("#f7d875", 51, 0, 4, 4);

// REAR LEGS

ratShape("#30292e", [
    [14, 39], [31, 38], [35, 48],
    [29, 58], [12, 58], [9, 53]
]);

ratShape("#66504e", [
    [16, 42], [28, 41], [30, 49],
    [24, 54], [13, 54]
]);

ratShape("#ad7271", [
    [12, 53], [26, 53], [29, 59],
    [8, 59]
]);

// MASSIVE HUNCHED BODY

ratShape("#292329", [
    [10, 43], [13, 30], [19, 24],
    [18, 19], [25, 22], [29, 15],
    [34, 19], [39, 13], [43, 18],
    [49, 17], [55, 23], [61, 32],
    [58, 45], [47, 54], [25, 55],
    [14, 50]
]);

ratShape("#514348", [
    [14, 41], [18, 30], [25, 24],
    [32, 21], [40, 19], [48, 22],
    [55, 29], [56, 42], [46, 49],
    [25, 51], [17, 47]
]);

ratShape("#74605c", [
    [20, 31], [27, 25], [36, 22],
    [44, 23], [48, 28], [37, 29],
    [30, 35], [23, 38]
]);

// JAGGED FUR

ratShape("#918079", [
    [20, 30], [25, 24], [29, 27],
    [34, 21], [38, 24], [32, 31],
    [26, 30], [22, 36]
]);

ratShape("#392f35", [
    [18, 37], [25, 33], [23, 40],
    [30, 38], [26, 45], [17, 46]
]);

// EXPOSED MUTATED FLESH

ratShape("#784b50", [
    [27, 35], [36, 31], [42, 36],
    [41, 45], [33, 49], [26, 43]
]);

ratShape("#b47773", [
    [29, 36], [36, 34], [39, 38],
    [37, 44], [32, 45], [29, 41]
]);

ratPixel("#d79a8c", 31, 36, 5, 2);
ratPixel("#8d5056", 33, 41, 4, 2);

// SWORD ENTRY WOUND

ratShape("#502d35", [
    [33, 22], [39, 19], [43, 24],
    [38, 29], [32, 27]
]);

ratPixel("#943d43", 35, 23, 5, 3);
ratPixel("#b7c9d4", 37, 20, 2, 4);

// LARGE FRONT LEG

ratShape("#30292e", [
    [43, 37], [55, 35], [60, 44],
    [56, 51], [60, 57], [43, 59],
    [39, 53]
]);

ratShape("#75605c", [
    [45, 39], [53, 38], [56, 44],
    [50, 52], [43, 51]
]);

ratShape("#bd807a", [
    [43, 52], [53, 51], [57, 57],
    [41, 57]
]);

// CLAWS

for (let i = 0; i < 4; i++) {
    ratPixel("#e2d0ae", 42 + i * 4, 57, 2, 4);
}

for (let i = 0; i < 4; i++) {
    ratPixel("#cbbba0", 10 + i * 4, 58, 2, 3);
}

// MONSTROUS HEAD

ratShape("#292329", [
    [48, 25], [55, 20], [62, 23],
    [67, 29], [72, 33], [78, 35],
    [79, 41], [72, 45], [65, 44],
    [61, 50], [50, 47], [46, 37]
]);

ratShape("#665458", [
    [50, 28], [56, 24], [62, 27],
    [66, 33], [73, 36], [74, 40],
    [63, 42], [57, 46], [50, 41]
]);

// EAR

ratShape("#302229", [
    [49, 28], [46, 21], [49, 15],
    [56, 16], [60, 22], [56, 29]
]);

ratShape("#a96c70", [
    [49, 23], [50, 18], [55, 19],
    [57, 23], [54, 27]
]);

ratPixel("#d38b87", 51, 19, 3, 4);

// SNOUT

ratShape("#b47773", [
    [65, 34], [72, 34], [77, 37],
    [76, 41], [69, 42], [65, 39]
]);

ratPixel("#332126", 75, 36, 4, 4);

// ANGRY RED EYE

ratPixel("#302229", 59, 29, 7, 5);
ratPixel("#a82027", 60, 30, 5, 3);
ratPixel("#ff3333", 61, 30, 3, 3);
ratPixel("#fff0a5", 63, 30, 1, 1);

ratShape("#30292e", [
    [57, 27], [66, 29], [65, 31],
    [57, 29]
]);

// OPEN MOUTH

ratShape("#21191f", [
    [60, 39], [75, 42], [73, 48],
    [66, 53], [59, 49]
]);

ratShape("#713b43", [
    [62, 44], [71, 45], [68, 49],
    [64, 50]
]);

// OVERSIZED FANGS

ratShape("#fff1bd", [
    [65, 40], [69, 41], [67, 48]
]);

ratShape("#d9c17a", [
    [72, 42], [75, 42], [72, 49]
]);

ratShape("#e9d6a1", [
    [62, 49], [65, 45], [66, 51]
]);

// FACIAL SCARS

ratPixel("#ad7773", 54, 33, 2, 6);
ratPixel("#ad7773", 56, 38, 2, 4);

// DRAW RATASTROPHE IN GAME

function drawRatastrophe(ctx, enemy, player) {
    const scale = 2;

    const breathe =
        Math.sin(Date.now() / 180) * 1.5;

    ctx.save();

    ctx.translate(
        Math.round(enemy.x),
        Math.round(enemy.y + breathe)
    );

    ctx.scale(
        player.x < enemy.x ? -1 : 1,
        1
    );

    ctx.imageSmoothingEnabled = false;

    ctx.drawImage(
        ratSprite,
        -80,
        -64,
        ratSprite.width * scale,
        ratSprite.height * scale
    );

    ctx.restore();
}
