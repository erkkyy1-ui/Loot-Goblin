function drawGribbSprite(ctx, player, facingX) {

    const scale = 2;
    const walking = player.moving;
    const step = Math.floor(Date.now() / 110) % 2;
    const bob = walking ? step : Math.floor(Date.now() / 350) % 2;

    ctx.save();
    ctx.translate(Math.round(player.x), Math.round(player.y));
    ctx.scale(facingX < 0 ? -1 : 1, 1);

    function pixel(color, x, y, w, h) {
        ctx.fillStyle = color;
        ctx.fillRect(
            (x - 16) * scale,
            (y - 16 + bob) * scale,
            w * scale,
            h * scale
        );
    }

    // COLORS

    const outline = "#20251c";
    const skin = "#789b40";
    const light = "#a6c65c";
    const shade = "#4b692c";
    const red = "#a12e35";
    const darkRed = "#601c28";
    const brightRed = "#ce4946";
    const leather = "#785034";
    const darkLeather = "#402b23";
    const cloth = "#b69a69";

    // SATCHEL

    pixel(outline, 21, 14, 8, 12);
    pixel(darkLeather, 22, 15, 6, 10);
    pixel(leather, 22, 15, 6, 5);
    pixel("#b18450", 23, 16, 4, 2);
    pixel("#dbb653", 24, 19, 2, 2);

    // CLOAK

    const sway = walking ? step : 0;

    pixel(outline, 7, 14, 16, 15);
    pixel(darkRed, 8, 15, 14, 13);
    pixel(red, 9, 15, 11, 11);
    pixel(red, 7 - sway, 22, 4, 6);
    pixel(darkRed, 8 - sway, 28, 3, 1);
    pixel(brightRed, 9, 16, 2, 9);

    // LEGS AND BOOTS

    const leftLeg = walking ? step : 0;
    const rightLeg = walking ? 1 - step : 0;

    pixel(outline, 11, 23 + leftLeg, 5, 7);
    pixel("#49443b", 12, 23 + leftLeg, 3, 4);
    pixel(darkLeather, 11, 27 + leftLeg, 5, 2);
    pixel(leather, 12, 27 + leftLeg, 3, 1);

    pixel(outline, 17, 23 + rightLeg, 5, 7);
    pixel("#49443b", 18, 23 + rightLeg, 3, 4);
    pixel(darkLeather, 17, 27 + rightLeg, 5, 2);
    pixel(leather, 18, 27 + rightLeg, 3, 1);

    // TUNIC

    pixel(outline, 10, 15, 13, 10);
    pixel(cloth, 11, 16, 11, 8);
    pixel("#d0b480", 12, 16, 5, 5);
    pixel("#8a7049", 20, 17, 2, 6);

    // SATCHEL STRAP

    for (let i = 0; i < 8; i++) {
        pixel(darkLeather, 12 + i, 16 + i, 2, 1);
    }

    // BELT

    pixel(darkLeather, 11, 22, 11, 2);
    pixel("#d9b34f", 15, 22, 3, 2);
    pixel("#60462a", 16, 22, 1, 1);

    // ARMS AND HANDS

    pixel(outline, 8, 17, 4, 7);
    pixel(skin, 9, 18, 2, 5);
    pixel(light, 9, 18, 1, 3);

    pixel(outline, 22, 17, 4, 7);
    pixel(skin, 23, 18, 2, 5);
    pixel(shade, 24, 20, 1, 3);

    // HEAD OUTLINE

    pixel(outline, 10, 2, 12, 13);
    pixel(outline, 8, 4, 16, 9);
    pixel(outline, 11, 14, 10, 2);

    // POINTED EARS

    pixel(outline, 1, 4, 8, 3);
    pixel(outline, 3, 7, 7, 3);
    pixel(outline, 6, 10, 4, 2);

    pixel(outline, 23, 4, 8, 3);
    pixel(outline, 22, 7, 7, 3);
    pixel(outline, 22, 10, 4, 2);

    pixel(skin, 2, 5, 7, 2);
    pixel(skin, 4, 7, 5, 2);
    pixel(shade, 6, 9, 3, 2);
    pixel("#c28b72", 4, 6, 4, 1);

    pixel(skin, 23, 5, 7, 2);
    pixel(skin, 23, 7, 5, 2);
    pixel(shade, 23, 9, 3, 2);
    pixel("#c28b72", 24, 6, 4, 1);

    // FACE

    pixel(skin, 10, 3, 12, 11);
    pixel(skin, 9, 5, 14, 7);
    pixel(light, 11, 3, 9, 3);
    pixel(light, 10, 6, 2, 5);
    pixel(shade, 21, 6, 2, 6);
    pixel(shade, 12, 13, 9, 2);

    // EYEBROWS

    pixel(shade, 11, 6, 4, 1);
    pixel(shade, 18, 6, 4, 1);

    // AMBER EYES

    pixel(outline, 11, 7, 4, 3);
    pixel(outline, 18, 7, 4, 3);
    pixel("#eac65e", 12, 7, 3, 2);
    pixel("#eac65e", 19, 7, 3, 2);
    pixel("#25251c", 14, 7, 1, 2);
    pixel("#25251c", 21, 7, 1, 2);

    // NOSE

    pixel(light, 15, 9, 3, 2);
    pixel(shade, 16, 11, 3, 1);

    // MISCHIEVOUS SMILE

    pixel(outline, 13, 12, 7, 1);
    pixel(outline, 19, 11, 1, 1);
    pixel("#f5e8cb", 18, 12, 1, 2);

    // RED CLOAK COLLAR

    pixel(darkRed, 9, 15, 14, 2);
    pixel(red, 10, 15, 12, 1);
    pixel(brightRed, 11, 16, 4, 2);
    pixel("#d9b34f", 16, 16, 2, 2);

    ctx.restore();
}