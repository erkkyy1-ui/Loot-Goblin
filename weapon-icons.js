const weaponIcons = {

    fists: `
        <path d="M8 24H16V16H24V20H32V16H40V20H48V24H56V40H48V48H24V40H8Z"
            fill="#8ab653" stroke="#344e25" stroke-width="3"/>
        <path d="M16 24H20V36H16ZM28 24H32V36H28ZM40 24H44V36H40Z"
            fill="#577d34"/>
        <path d="M16 20H24V24H16ZM32 20H40V24H32Z"
            fill="#b7d77c"/>
    `,

    dagger: `
        <g transform="rotate(40 32 32)">
            <path d="M28 10L32 4L36 10V34H28Z"
                fill="#b5b5b5"/>
            <rect x="32" y="12" width="4" height="22" fill="#885239"/>
            <rect x="22" y="34" width="20" height="5" fill="#a87536"/>
            <rect x="29" y="39" width="6" height="15" fill="#70451f"/>
            <rect x="26" y="54" width="12" height="5" fill="#a87536"/>
        </g>
    `,

    sword: `
        <g transform="rotate(40 32 32)">
            <path d="M27 8L32 1L37 8V39H27Z"
                fill="#dce5eb"/>
            <rect x="32" y="8" width="5" height="31" fill="#8898a1"/>
            <rect x="19" y="39" width="26" height="6" fill="#b68b44"/>
            <rect x="29" y="45" width="6" height="12" fill="#70451f"/>
            <rect x="26" y="57" width="12" height="5" fill="#b68b44"/>
        </g>
    `,

    axe: `
        <g transform="rotate(35 32 32)">
            <rect x="28" y="10" width="8" height="50" fill="#70451f"/>
            <rect x="28" y="12" width="3" height="45" fill="#bd8c54"/>
            <path d="M10 8H28V32H10L4 26V14Z" fill="#a8b5bd"/>
            <path d="M36 8H54L60 14V26L54 32H36Z" fill="#a8b5bd"/>
            <path d="M10 8H15V32H10L4 26V14Z" fill="#e1e8ed"/>
            <path d="M49 8H54L60 14V26L54 32H49Z" fill="#e1e8ed"/>
            <rect x="27" y="10" width="10" height="22" fill="#687780"/>
        </g>
    `,

    club: `
        <g transform="rotate(35 32 32)">
            <path d="M22 4H42V10H46V30H40V38H36V60H28V38H24V30H18V10H22Z"
                fill="#70451f"/>
            <path d="M24 8H40V14H42V28H36V36H32V56H30V36H28V28H22V14H24Z"
                fill="#bd8c54"/>
            <path d="M24 12H28V28H24Z" fill="#dfb67d"/>
            <path d="M34 16H38V28H34Z" fill="#79512e"/>
        </g>
    `,

    "broken-bottle": `
        <g transform="rotate(35 32 32)">
            <path d="M20 8H28V16H36V4H44V32H40V48H24V32H20Z"
                fill="#477b50"/>
            <path d="M24 20H30V40H24Z" fill="#9bd59a"/>
            <rect x="27" y="48" width="10" height="12" fill="#315c38"/>
        </g>
    `,

    "rusty-cleaver": `
        <g transform="rotate(40 32 32)">
            <path d="M18 6H44V38H18Z" fill="#9c8270"/>
            <rect x="18" y="6" width="5" height="32" fill="#d1c0a9"/>
            <rect x="28" y="38" width="9" height="21" fill="#70451f"/>
            <rect x="30" y="14" width="7" height="6" fill="#934d32"/>
        </g>
    `,

    pitchfork: `
        <g transform="rotate(30 32 32)">
            <rect x="29" y="24" width="6" height="36" fill="#805632"/>
            <rect x="16" y="5" width="5" height="23" fill="#aab4bb"/>
            <rect x="29" y="2" width="6" height="26" fill="#dce5eb"/>
            <rect x="43" y="5" width="5" height="23" fill="#aab4bb"/>
            <rect x="16" y="24" width="32" height="6" fill="#687780"/>
        </g>
    `,

    spear: `
        <g transform="rotate(35 32 32)">
            <rect x="29" y="20" width="6" height="42" fill="#805632"/>
            <path d="M32 0L42 16L32 28L22 16Z" fill="#b8c5ce"/>
            <path d="M32 0L32 28L22 16Z" fill="#e4edf2"/>
        </g>
    `,

    hammer: `
        <g transform="rotate(35 32 32)">
            <rect x="28" y="8" width="8" height="54" fill="#513b2b"/>
            <rect x="8" y="8" width="48" height="24" fill="#647c9c"/>
            <rect x="8" y="8" width="48" height="6" fill="#c6d9ef"/>
            <rect x="25" y="8" width="14" height="26" fill="#394858"/>
        </g>
    `,

    "venom-fang": `
        <g transform="rotate(40 32 32)">
            <path d="M26 6H40V18H36V28H30V38H20V28H26Z"
                fill="#79ed38"/>
            <path d="M30 8H35V22H30Z" fill="#d0ff9b"/>
            <rect x="17" y="38" width="22" height="5" fill="#355e24"/>
            <rect x="25" y="43" width="7" height="16" fill="#473e30"/>
            <rect x="42" y="24" width="5" height="7" fill="#79ed38"/>
        </g>
    `,

    "gravekeepers-scythe": `
        <g transform="rotate(25 32 32)">
            <rect x="28" y="8" width="6" height="54" fill="#514035"/>
            <path d="M28 4H54V10H60V22H54V16H40V12H28Z"
                fill="#8398bd"/>
            <path d="M34 8H54V12H58V18H54V16H40V12H34Z"
                fill="#d3dff1"/>
        </g>
    `,

    bloodletter: `
        <g transform="rotate(40 32 32)">
            <path d="M26 8L32 2L38 8V40H26Z" fill="#a82b35"/>
            <rect x="30" y="8" width="4" height="30" fill="#ed6262"/>
            <rect x="19" y="40" width="26" height="5" fill="#543039"/>
            <rect x="29" y="45" width="6" height="14" fill="#382329"/>
            <rect x="25" y="59" width="14" height="4" fill="#a82b35"/>
        </g>
    `,

    staff: `
        <g transform="rotate(30 32 32)">
            <rect x="28" y="18" width="8" height="44" fill="#65452e"/>
            <rect x="28" y="22" width="3" height="38" fill="#b68b54"/>
            <path d="M20 8H44V22H38V30H26V22H20Z" fill="#b68b44"/>
            <path d="M26 2H38V8H44V18H38V24H26V18H20V8H26Z"
                fill="#9858df"/>
            <rect x="26" y="8" width="8" height="8" fill="#e1baff"/>
            <rect x="25" y="32" width="14" height="5" fill="#d4ad54"/>
        </g>
    `,

    "the-last-attempt": `
        <g transform="rotate(40 32 32)">
            <path d="M24 8L32 0L40 8V39H24Z" fill="#c3cbd1"/>
            <path d="M24 8L32 0V39H24Z" fill="#f1e9c8"/>
            <rect x="32" y="12" width="4" height="25" fill="#a82b35"/>
            <rect x="15" y="38" width="34" height="7" fill="#ffb52e"/>
            <rect x="28" y="45" width="8" height="14" fill="#493226"/>
            <rect x="24" y="57" width="16" height="6" fill="#d69a32"/>
            <rect x="29" y="39" width="6" height="6" fill="#b52d38"/>
        </g>
    `

};

weaponIcons["wizard-staff"] = weaponIcons.staff;

function getWeaponIcon(type) {
    const icon = weaponIcons[type] || `
        <rect x="16" y="16" width="32" height="32"
            fill="#302b25" stroke="#b68b44" stroke-width="3"/>
        <text x="32" y="41" text-anchor="middle"
            font-size="28" fill="#ffb52e">?</text>
    `;

    return `
        <svg viewBox="0 0 64 64"
            width="80" height="80"
            shape-rendering="crispEdges">
            ${icon}
        </svg>
    `;
}

Object.assign(weaponIcons, {

    "iron-mace": `
        <g transform="rotate(40 32 32)">
            <rect x="28" y="22" width="8" height="38" fill="#795438"/>
            <rect x="18" y="6" width="28" height="24" fill="#929ba5"/>
            <rect x="22" y="6" width="6" height="24" fill="#d5dce5"/>
            <rect x="36" y="6" width="6" height="24" fill="#59616c"/>
        </g>
    `,

    "twin-daggers": `
        <g transform="rotate(35 32 32)">
            <path d="M12 8L20 0L28 8V35H12Z" fill="#d5dce5"/>
            <rect x="8" y="34" width="24" height="5" fill="#b68b44"/>
            <rect x="16" y="39" width="8" height="17" fill="#795438"/>
            <path d="M36 8L44 0L52 8V35H36Z" fill="#d5dce5"/>
            <rect x="32" y="34" width="24" height="5" fill="#b68b44"/>
            <rect x="40" y="39" width="8" height="17" fill="#795438"/>
        </g>
    `,

    morningstar: `
        <g transform="rotate(40 32 32)">
            <rect x="28" y="24" width="8" height="36" fill="#795438"/>
            <rect x="19" y="10" width="26" height="24" fill="#9ba5ae"/>
            <path d="M26 10L32 0L38 10 M19 15L8 22L19 29 M45 15L56 22L45 29" fill="#d5dce5"/>
            <rect x="24" y="14" width="7" height="12" fill="#d5dce5"/>
        </g>
    `,

    "executioners-axe": `
        <g transform="rotate(35 32 32)">
            <rect x="28" y="5" width="8" height="55" fill="#51382b"/>
            <path d="M32 8H54L60 16V34L54 42H32Z" fill="#647c9c"/>
            <path d="M48 8H54L60 16V34L54 42H48Z" fill="#c6d9ef"/>
            <rect x="24" y="14" width="14" height="16" fill="#394858"/>
        </g>
    `,

    "goblin-kings-blade": `
        <g transform="rotate(40 32 32)">
            <path d="M20 12L32 0L44 12V38H20Z" fill="#9858df"/>
            <path d="M20 12L32 0V38H20Z" fill="#d4a6ff"/>
            <rect x="12" y="36" width="40" height="7" fill="#e8b544"/>
            <rect x="28" y="43" width="8" height="14" fill="#493226"/>
            <rect x="24" y="57" width="16" height="6" fill="#e8b544"/>
            <rect x="29" y="36" width="6" height="7" fill="#79ed38"/>
        </g>
    `,

    "apprentices-staff": `
        <g transform="rotate(35 32 32)">
            <rect x="29" y="18" width="6" height="44" fill="#91643d"/>
            <rect x="24" y="17" width="16" height="7" fill="#b68b44"/>
            <path d="M32 0L43 10L32 22L21 10Z" fill="#82c8ff"/>
            <rect x="28" y="6" width="6" height="8" fill="#d9f3ff"/>
        </g>
    `,

    "emberwood-staff": `
        <g transform="rotate(35 32 32)">
            <rect x="28" y="20" width="8" height="42" fill="#653524"/>
            <path d="M20 25V12L27 17L34 0L40 12L46 8V25Z" fill="#ff7838"/>
            <path d="M27 25V17L34 8L39 25Z" fill="#ffdc62"/>
            <rect x="24" y="25" width="16" height="5" fill="#a64b28"/>
        </g>
    `,

    bonecaster: `
        <g transform="rotate(35 32 32)">
            <rect x="28" y="22" width="8" height="38" fill="#d9e4c8"/>
            <rect x="22" y="5" width="20" height="18" fill="#e9e4cf"/>
            <rect x="18" y="10" width="28" height="10" fill="#e9e4cf"/>
            <rect x="23" y="11" width="6" height="6" fill="#302b25"/>
            <rect x="35" y="11" width="6" height="6" fill="#302b25"/>
            <rect x="28" y="23" width="8" height="6" fill="#b8b39c"/>
            <rect x="24" y="55" width="16" height="7" fill="#e9e4cf"/>
        </g>
    `,

    "the-hollow-star": `
        <g transform="rotate(35 32 32)">
            <rect x="28" y="24" width="8" height="38" fill="#39294f"/>
            <path d="M32 0L38 14L54 14L42 25L46 40L32 31L18 40L22 25L10 14L26 14Z" fill="#a66bff"/>
            <path d="M32 10L36 20L32 28L28 20Z" fill="#20142f"/>
            <rect x="24" y="40" width="16" height="5" fill="#d4a6ff"/>
        </g>
    `

});