const BOSS_TEST_MODE = false;

const bossLootTable = {
    1: {
        weapon: "the-last-attempt",
        rarity: "Legendary",
        chance: 0.05
    }
};

function rollBossLoot(bossNumber) {
    const loot = bossLootTable[bossNumber];

    if (!loot) return null;

    if (BOSS_TEST_MODE || Math.random() < loot.chance) {
        return loot.weapon;
    }

    return null;
}