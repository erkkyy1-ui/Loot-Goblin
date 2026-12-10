
const collectionScreen = document.getElementById("collection-screen");

let discoveredWeapons = ["fists"];

try {
    const saved = JSON.parse(
        localStorage.getItem("lootGoblinWeapons")
    );

    if (Array.isArray(saved)) {
        discoveredWeapons = [...new Set([
            "fists",
            ...saved.filter(id => Object.hasOwn(weapons, id))
        ])];
    }
} catch (error) {
    console.warn("Could not load collection.", error);
}

function discoverWeapon(type) {
    if (!Object.hasOwn(weapons, type)) return;

    if (!discoveredWeapons.includes(type)) {
        discoveredWeapons.push(type);

        try {
            localStorage.setItem(
                "lootGoblinWeapons",
                JSON.stringify(discoveredWeapons)
            );
        } catch (error) {
            console.warn("Could not save collection.", error);
        }
    }
}

function renderCollection() {
    const grid = document.getElementById("weapon-grid");

    grid.innerHTML = "";

    for (const [id, weapon] of Object.entries(weapons)) {
        const discovered = discoveredWeapons.includes(id);

        const card = document.createElement("div");

        card.className = discovered
            ? "weapon-card"
            : "weapon-card locked";

        if (discovered) {
            card.innerHTML = `
                <div class="weapon-icon">
                    ${getWeaponIcon(id)}
                </div>

                <div class="weapon-name">
                    ${weapon.name}
                </div>

                <div class="weapon-rarity"
                    style="color: ${weapon.rarity === "Uncommon" ? "#80d65c" : "#b5b5b5"}">
                    ${weapon.rarity}
                </div>

                <div class="weapon-stats">
                    Damage: ${weapon.damage}<br>
                    Range: ${weapon.range}<br>
                    Cooldown: ${weapon.cooldown}s
                </div>
            `;
        } else {
            card.innerHTML = `
                <div class="weapon-icon"
                    style="font-size: 60px; color: #646b59;">
                    ?
                </div>

                <div class="weapon-name">
                    ???
                </div>

                <div class="weapon-rarity">
                    Undiscovered
                </div>

                <div class="weapon-stats">
                    Find this weapon in the dungeon.
                </div>
            `;
        }

        grid.appendChild(card);
    }

    const total = Object.keys(weapons).length;
    const found = discoveredWeapons.length;

    document.getElementById("collection-progress").textContent =
        "Weapons Discovered: " + found + " / " + total;

    document.getElementById("collection-progress-fill").style.width =
        (found / total * 100) + "%";
}

document.getElementById("collection-button").addEventListener("click", () => {
    document.getElementById("main-menu").hidden = true;
    collectionScreen.hidden = false;

    renderCollection();
});

document.getElementById("collection-back").addEventListener("click", () => {
    collectionScreen.hidden = true;
    document.getElementById("main-menu").hidden = false;
});

