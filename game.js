
const menu = document.getElementById("main-menu");
const gameScreen = document.getElementById("game-screen");
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const keys = {};

let playing = false;
let attackCooldown = 0;
let attackFlash = 0;
let loot = [];
let enemies = [];
let floor = 1;
let room = 1;
let chest = null;
let chestChecked = false;
let weaponDrop = null;
let interactPressed = false;
let dodgeTimer = 0;
let dodgeCooldown = 0;
let dodgeX = 0;
let dodgeY = 0;
let facingX = 1;
let facingY = 0;
const door = {
    x: 880,
    y: 270,
    width: 48,
    height: 80
};
const player = {
    x: 480,
    y: 270,
    size: 32,
    speed: 240,
    health: 100,
    maxHealth: 100,
    gold: 0,
weapon: "fists"
};

// ENEMY CREATION


const enemyTypes = {
    basic: {
        size: 28,
        speed: 90,
        health: 30,
        damage: 5,
        gold: 10,
        color: "#b94a4a"
    },

    runner: {
        size: 22,
        speed: 180,
        health: 20,
        damage: 3,
        gold: 8,
        color: "#b37cdb"
    },

    brute: {
        size: 44,
        speed: 55,
        health: 80,
        damage: 15,
        gold: 25,
        color: "#d68b42"
    }
};

function spawnEnemy(x, y, type = "basic") {
    const stats = enemyTypes[type];

    const speciesGroups = {
        basic: ["giant-rat", "sewer-slime", "cave-bat"],
        runner: ["rabid-rat", "cave-bat"],
        brute: ["ratman"]
    };

    const group = speciesGroups[type] || speciesGroups.basic;

    const species = group[
        Math.floor(Math.random() * group.length)
    ];

    enemies.push({
        x: x,
        y: y,
        type: type,
        ...stats,
        species: species,
        maxHealth: stats.health,
        cooldown: 0
    });
}




function spawnRoom() {
    enemies = [];
    chest = null;
    chestChecked = false;
    weaponDrop = null;
    interactPressed = false;
generateDungeon(canvas.width, canvas.height, floor === 1 && room === 5);
if (floor === 1 && room === 5) {

    const boss = bossTypes.ratastrophe;

    enemies.push({
        x: 750,
        y: 270,
        ...boss,
        type: "boss",
        maxHealth: boss.health,
        cooldown: 0
    });

    return;
}

    const count = Math.min(4 + room, 12);

    for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 / count) * i;

        const x = 480 + Math.cos(angle) * 340;
        const y = 270 + Math.sin(angle) * 160;

        let type = "basic";
        const roll = Math.random();

        if (room >= 3 && roll < 0.25) {
            type = "brute";
        } else if (room >= 2 && roll < 0.55) {
            type = "runner";
        }

        spawnEnemy(x, y, type);
    }
}
let runStats = {
    roomsCleared: 0,
    enemiesSlain: 0,
    goldCollected: 0,
    timeSurvived: 0,
    rarestLoot: "None"
};
// START GAME

document.getElementById("play-button").addEventListener("click", () => {
    menu.hidden = true;
    gameScreen.hidden = false;
    playing = true;
runStats = {
    roomsCleared: 0,
    enemiesSlain: 0,
    goldCollected: 0,
    timeSurvived: 0,
    rarestLoot: "None"
};

    player.x = 480;
    player.y = 270;
    player.health = player.maxHealth;
    player.gold = 0;
player.weapon = "fists";
room = 1;
    loot = [];
    attackCooldown = 0;
    attackFlash = 0;
dodgeTimer = 0;
dodgeCooldown = 0;
facingX = 1;
facingY = 0;
    spawnRoom();

    for (const key in keys) {
        keys[key] = false;
    }

    document.activeElement.blur();
});

// CONTROLS

window.addEventListener("keydown", (e) => {
    keys[e.key.toLowerCase()] = true;
if (playing && e.key.toLowerCase() === "e" && !e.repeat) {
    interactPressed = true;
}    if (playing && (e.key.startsWith("Arrow") || e.key === " ")) {
        e.preventDefault();
    }

   });

window.addEventListener("keyup", (e) => {
    keys[e.key.toLowerCase()] = false;
});

window.addEventListener("blur", () => {
    for (const key in keys) {
        keys[key] = false;
    }
});

// PLAYER MOVEMENT


   
function update(dt) {
    let dx = 0;
    let dy = 0;

    dodgeCooldown = Math.max(0, dodgeCooldown - dt);

    if (keys["w"] || keys["arrowup"]) dy--;
    if (keys["s"] || keys["arrowdown"]) dy++;
    if (keys["a"] || keys["arrowleft"]) dx--;
    if (keys["d"] || keys["arrowright"]) dx++;

    const length = Math.hypot(dx, dy);
	player.moving = length > 0;

    if (length > 0) {
        facingX = dx / length;
        facingY = dy / length;
    }

    if (keys["shift"] && dodgeCooldown <= 0 && dodgeTimer <= 0) {
        dodgeTimer = 0.18;
        dodgeCooldown = 1.2;

        dodgeX = facingX;
        dodgeY = facingY;
    }

    if (dodgeTimer > 0) {
        const step = Math.min(dt, dodgeTimer);

        player.x += dodgeX * 750 * step;
        player.y += dodgeY * 750 * step;

        dodgeTimer = Math.max(0, dodgeTimer - dt);
    } else if (length > 0) {
        player.x += dx / length * player.speed * dt;
        player.y += dy / length * player.speed * dt;
    }

    player.x = Math.max(48, Math.min(canvas.width - 48, player.x));
    player.y = Math.max(80, Math.min(canvas.height - 48, player.y));
}


// ENEMY MOVEMENT

function updateEnemies(dt) {
    for (const enemy of enemies) {
        if (enemy.health <= 0) continue;

        enemy.cooldown = Math.max(0, enemy.cooldown - dt);

        const dx = player.x - enemy.x;
        const dy = player.y - enemy.y;
        const distance = Math.hypot(dx, dy);

        if (distance > (player.size + enemy.size) / 2) {
            enemy.x += dx / distance * enemy.speed * dt;
            enemy.y += dy / distance * enemy.speed * dt;
        }

        // Prevent enemies from stacking.

        for (const other of enemies) {
            if (other === enemy || other.health <= 0) continue;

            const sx = enemy.x - other.x;
            const sy = enemy.y - other.y;
            const separation = Math.hypot(sx, sy);

            if (separation < 30 && separation > 0) {
                enemy.x += sx / separation * 60 * dt;
                enemy.y += sy / separation * 60 * dt;
            }
        }

        enemy.x = Math.max(46, Math.min(canvas.width - 46, enemy.x));
        enemy.y = Math.max(78, Math.min(canvas.height - 46, enemy.y));
    }
}

// COMBAT

function updateCombat(dt) {
    attackCooldown = Math.max(0, attackCooldown - dt);
    attackFlash = Math.max(0, attackFlash - dt);
const weapon = weapons[player.weapon];
    const attacking = keys[" "] && attackCooldown <= 0;

    if (attacking) {
       attackCooldown = weapon.cooldown;
        attackFlash = 0.15;
    }

    for (const enemy of enemies) {
        if (enemy.health <= 0) continue;

        const distance = Math.hypot(
            player.x - enemy.x,
            player.y - enemy.y
        );

        const hitboxRadius = enemy.bossNumber ? enemy.size / 2 : 0;

if (attacking && distance <= weapon.range + hitboxRadius) {
            enemy.health = Math.max(0, enemy.health - weapon.damage);

            if (enemy.health === 0) {
runStats.enemiesSlain++;
               dropGold(enemy.x, enemy.y, enemy.gold);
if (enemy.bossNumber) {

    const reward = rollBossLoot(enemy.bossNumber);

    if (reward) {
        weaponDrop = {
            x: enemy.x,
            y: enemy.y,
            type: reward
        };
    }
}
                continue;
            }
        }

        if (
    distance <= (player.size + enemy.size) / 2 + 5 &&
    enemy.cooldown <= 0 &&
    dodgeTimer <= 0
) {
            player.health = Math.max(0, player.health - enemy.damage);
            enemy.cooldown = 1;
        }
    }

    if (player.health <= 0) {
    playing = false;
    gameScreen.hidden = true;
    menu.hidden = true;

    showDeathScreen({
    floor: floor,
    rooms: runStats.roomsCleared,
    kills: runStats.enemiesSlain,
    gold: runStats.goldCollected,
    time: Math.floor(runStats.timeSurvived / 60)
        + ":" +
        String(Math.floor(runStats.timeSurvived % 60))
        .padStart(2, "0"),
    rarity: runStats.rarestLoot
});

    return;
}
}

// LOOT SYSTEM


function dropGold(x, y, amount) {
    const count = Math.ceil(amount / 2);

    for (let i = 0; i < count; i++) {
        loot.push({
            x: Math.max(45, Math.min(
                canvas.width - 45,
                x + Math.random() * 60 - 30
            )),

            y: Math.max(65, Math.min(
                canvas.height - 45,
                y + Math.random() * 60 - 30
            )),

            amount: Math.min(2, amount - i * 2),
            phase: Math.random() * Math.PI * 2
        });
    }
}


function updateLoot() {
    for (let i = loot.length - 1; i >= 0; i--) {
        const item = loot[i];

        const distance = Math.hypot(
            player.x - item.x,
            player.y - item.y
        );

        if (distance < 28) {
            player.gold += item.amount;
runStats.goldCollected += item.amount;
            loot.splice(i, 1);
        }
    }
}

function drawLoot() {
    for (const item of loot) {
        const bounce = Math.sin(
            performance.now() / 200 + item.phase
        ) * 3;

        ctx.save();

        ctx.shadowColor = "#ffd700";
        ctx.shadowBlur = 15;

        ctx.beginPath();
        ctx.arc(item.x, item.y + bounce, 8, 0, Math.PI * 2);
        ctx.fillStyle = "#e6b84a";
        ctx.fill();

        ctx.strokeStyle = "#fff0a0";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.restore();

        ctx.fillStyle = "#fff0a0";
        ctx.font = "bold 10px Arial";
        ctx.textAlign = "center";
        ctx.fillText("$", item.x, item.y + bounce + 3);
    }
}

// DUNGEON

function roomCleared() {
    return enemies.every(enemy => enemy.health <= 0);
}

function updateDoor() {
    if (!roomCleared()) return;

    const distance = Math.hypot(
        player.x - door.x,
        player.y - door.y
    );

    if (distance < 40) {
runStats.roomsCleared++;
        room++;

        player.x = 480;
        player.y = 270;

loot = [];
attackFlash = 0;
attackCooldown = 0;

chest = null;
chestChecked = false;
weaponDrop = null;
interactPressed = false;

spawnRoom();    }
}

function drawDoor() {
    const unlocked = roomCleared();

    ctx.save();

    ctx.fillStyle = unlocked ? "#394c25" : "#382626";
    ctx.strokeStyle = unlocked ? "#a8e65c" : "#9e4545";
    ctx.lineWidth = 3;

    if (unlocked) {
        ctx.shadowColor = "#a8e65c";
        ctx.shadowBlur = 20;
    }

    ctx.fillRect(
        door.x - door.width / 2,
        door.y - door.height / 2,
        door.width,
        door.height
    );

    ctx.strokeRect(
        door.x - door.width / 2,
        door.y - door.height / 2,
        door.width,
        door.height
    );

    ctx.restore();

    ctx.fillStyle = unlocked ? "#a8e65c" : "#d66b6b";
    ctx.font = "bold 14px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
        unlocked ? "NEXT ROOM" : "LOCKED",
        door.x,
        door.y - 52
    );
}

function rollWeapon() {
    const roll = Math.random();
    let rarity;

    if (roll < 0.60) {
        rarity = "Common";
    } else if (roll < 0.85) {
        rarity = "Uncommon";
    } else if (roll < 0.97) {
        rarity = "Rare";
    } else {
        rarity = "Epic";
    }

    const pool = Object.keys(weapons).filter(type =>
        type !== "fists" &&
        !weapons[type].bossExclusive &&
        weapons[type].rarity === rarity
    );

    if (pool.length === 0) return "dagger";

    return pool[Math.floor(Math.random() * pool.length)];
}
function updateChest() {
    if (roomCleared() && !chestChecked) {
        chestChecked = true;

        if (room === 1 || Math.random() < 0.30) {
            chest = {
                x: 480,
                y: 180,
                opened: false
            };
        }
    }

    if (interactPressed) {
        interactPressed = false;

        if (weaponDrop) {
            const distance = Math.hypot(
                player.x - weaponDrop.x,
                player.y - weaponDrop.y
            );

            if (distance < 65) {
                player.weapon = weaponDrop.type;
discoverWeapon(player.weapon);
const rarityOrder = [
    "None", "Common", "Uncommon",
    "Rare", "Epic", "Legendary", "Mythic"
];

const foundWeapon = weapons[player.weapon];

if (
    rarityOrder.indexOf(foundWeapon.rarity) >
    (runStats.rarestLootRank ?? 0)
) {
    runStats.rarestLootRank =
        rarityOrder.indexOf(foundWeapon.rarity);

    runStats.rarestLoot = foundWeapon.name;
}
                weaponDrop = null;
                attackFlash = 0;
                return;
            }
        }

       if (chest && !chest.opened && !weaponDrop) {
            const distance = Math.hypot(
                player.x - chest.x,
                player.y - chest.y
            );

            if (distance < 65) {
                chest.opened = true;

                weaponDrop = {
                    x: chest.x,
                    y: chest.y + 65,
                    type: rollWeapon()
                };
            }
        }
    }
}

function drawChest() {
    if (!chest) return;

    const x = chest.x;
    const y = chest.y;

    ctx.save();

    if (!chest.opened) {
        ctx.shadowColor = "#e6b84a";
        ctx.shadowBlur = 15;
    }

    ctx.fillStyle = "#70451f";
    ctx.fillRect(x - 24, y - 12, 48, 30);

    ctx.fillStyle = "#a87536";
    ctx.fillRect(
        x - 24,
        y - (chest.opened ? 28 : 22),
        48,
        12
    );

    ctx.fillStyle = "#e6b84a";
    ctx.fillRect(x - 19, y - 12, 5, 30);
    ctx.fillRect(x + 14, y - 12, 5, 30);

    ctx.fillStyle = "#f5d36b";
    ctx.fillRect(x - 5, y - 5, 10, 12);

    ctx.restore();

    const distance = Math.hypot(
        player.x - x,
        player.y - y
    );

    if (!chest.opened && distance < 65) {
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 14px Arial";
        ctx.textAlign = "center";
        ctx.fillText("[E] Open Chest", x, y - 38);
    }
}

function drawWeaponDrop() {
    if (!weaponDrop) return;

    const weapon = weapons[weaponDrop.type];

    const bounce = Math.sin(
        performance.now() / 200
    ) * 5;

    const x = weaponDrop.x;
    const y = weaponDrop.y + bounce;

    ctx.save();

    ctx.shadowColor = weapon.color;
    ctx.shadowBlur = 20;

    ctx.translate(x, y);
    ctx.rotate(Math.PI / 4);

    ctx.fillStyle = weapon.color;
    ctx.fillRect(-5, -18, 10, 26);

    ctx.fillStyle = "#b58a45";
    ctx.fillRect(-12, 8, 24, 5);

    ctx.fillStyle = "#70451f";
    ctx.fillRect(-4, 13, 8, 12);

    ctx.restore();

    ctx.textAlign = "center";
    ctx.font = "bold 14px Arial";
    ctx.fillStyle = weapon.color;

    ctx.fillText(weapon.name, x, y - 32);

    ctx.font = "12px Arial";
    ctx.fillText(
        weapon.rarity + " | DMG: " + weapon.damage,
        x,
        y - 47
    );

    const distance = Math.hypot(
        player.x - weaponDrop.x,
        player.y - weaponDrop.y
    );

    if (distance < 65) {
        ctx.fillStyle = "#ffffff";
        ctx.fillText("[E] Equip", x, y + 40);
    }
}

function drawDungeon() {
    drawDungeonEnvironment(ctx, canvas.width, canvas.height);
}
// DRAW PLAYER

function drawPlayer() {
    ctx.fillStyle = dodgeTimer > 0 ? "#d8ffb0" : "#79b84a";

if (dodgeTimer > 0) {
    ctx.save();

    for (let i = 1; i <= 4; i++) {
        ctx.globalAlpha = 0.4 / i;
        ctx.fillRect(
            player.x - dodgeX * i * 12 - 16,
            player.y - dodgeY * i * 12 - 16,
            32,
            32
        );
    }

    ctx.restore();
}

    drawGribbSprite(ctx, player, facingX);
drawHeldWeapon(ctx, player, facingX, attackFlash);
    ctx.fillStyle = "#ffffff";
    ctx.font = "14px Arial";
    ctx.textAlign = "center";
    ctx.fillText("Gribb", player.x, player.y - 56);
}

// DRAW ENEMIES

function drawEnemies() {
    for (const enemy of enemies) {
        if (enemy.health <= 0) continue;

        if (enemy.species === "ratastrophe") {
    drawRatastrophe(ctx, enemy, player);
} else {
    drawCellarEnemy(ctx, enemy, player);
}
if (enemy.bossNumber) {

    ctx.fillStyle = "#111111";
    ctx.fillRect(280, 75, 400, 18);

    ctx.fillStyle = "#a51d32";
    ctx.fillRect(
        280,
        75,
        400 * enemy.health / enemy.maxHealth,
        18
    );

    ctx.fillStyle = "#e8c66a";
    ctx.font = "bold 18px Arial";
    ctx.textAlign = "center";

    ctx.fillText(enemy.name, 480, 65);

    continue;
}
        ctx.fillStyle = "#111111";
        ctx.fillRect(enemy.x - 18, enemy.y - 25, 36, 5);

        ctx.fillStyle = "#d63c3c";
        ctx.fillRect(
            enemy.x - 18,
            enemy.y - 25,
            36 * enemy.health / enemy.maxHealth,
            5
        );
    }
}

// ATTACK EFFECT


function drawAttack() {
    if (attackFlash <= 0) return;

    const weapon = weapons[player.weapon];

    ctx.save();

    ctx.beginPath();
    ctx.arc(
        player.x,
        player.y,
        weapon.range,
        0,
        Math.PI * 2
    );

    ctx.globalAlpha = 0.15;
    ctx.fillStyle = weapon.color;
    ctx.fill();

    ctx.globalAlpha = 1;
    ctx.strokeStyle = weapon.color;
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.restore();
}

// HUD

function drawHUD() {
    ctx.textAlign = "left";
    ctx.font = "bold 18px Arial";

    ctx.fillStyle = "#222222";
    ctx.fillRect(20, 15, 200, 20);

    ctx.fillStyle = "#b93636";
    ctx.fillRect(20, 15, 200 * player.health / player.maxHealth, 20);

    ctx.fillStyle = "#ffffff";
    ctx.fillText("HP: " + player.health, 25, 31);

    ctx.fillStyle = "#e6b84a";
    ctx.fillText("Gold: " + player.gold, 250, 31);
ctx.fillStyle = "#222222";
ctx.fillRect(20, 45, 140, 10);

ctx.fillStyle = "#70c9e8";
ctx.fillRect(20, 45, 140 * (1 - dodgeCooldown / 1.2), 10);

ctx.font = "12px Arial";
ctx.fillStyle = "#ffffff";
ctx.fillText("DODGE", 20, 70);
ctx.font = "bold 18px Arial";
const weapon = weapons[player.weapon];

ctx.font = "bold 14px Arial";
ctx.fillStyle = weapon.color;
ctx.textAlign = "left";

ctx.fillText("Weapon: " + weapon.name, 250, 55);
ctx.fillText("DMG: " + weapon.damage, 250, 73);

ctx.font = "bold 18px Arial";
    const remaining = enemies.filter(e => e.health > 0).length;

    ctx.fillStyle = "#ffffff";
    ctx.fillText("Enemies: " + remaining, 440, 31);

    ctx.textAlign = "right";
    ctx.fillStyle = "#e6b84a";
   ctx.fillText("F" + floor + " - Room " + room, 935, 31);
    if (remaining === 0) {
        ctx.textAlign = "center";
        ctx.font = "bold 26px Arial";
        ctx.fillStyle = "#e6b84a";
        ctx.fillText("ROOM CLEARED!", 480, 70);
    }
}

// GAME LOOP

let lastTime = performance.now();

function gameLoop(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (playing && !isPaused) {
	runStats.timeSurvived += dt;
        update(dt);
        updateEnemies(dt);
        updateCombat(dt);

        if (playing) {
            updateLoot();
            updateChest();
            updateDoor();

            drawDungeon();
            drawDoor();
            drawChest();
            drawLoot();
            drawWeaponDrop();
            drawAttack();
            drawEnemies();
            drawPlayer();
            drawHUD();
        }
    }

    requestAnimationFrame(gameLoop);
}
	requestAnimationFrame(gameLoop);
