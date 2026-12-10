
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
            <rect x="32" y="12" width="4" height="22"
                fill="#885239"/>
            <rect x="22" y="34" width="20" height="5"
                fill="#a87536"/>
            <rect x="29" y="39" width="6" height="15"
                fill="#70451f"/>
            <rect x="26" y="54" width="12" height="5"
                fill="#a87536"/>
        </g>
    `,

    sword: `
        <g transform="rotate(40 32 32)">
            <path d="M27 8L32 1L37 8V39H27Z"
                fill="#dce5eb"/>
            <rect x="32" y="8" width="5" height="31"
                fill="#8898a1"/>
            <rect x="19" y="39" width="26" height="6"
                fill="#b68b44"/>
            <rect x="29" y="45" width="6" height="12"
                fill="#70451f"/>
            <rect x="26" y="57" width="12" height="5"
                fill="#b68b44"/>
        </g>
    `,

    axe: `
        <g transform="rotate(35 32 32)">
            <rect x="28" y="10" width="8" height="50"
                fill="#70451f"/>
            <rect x="28" y="12" width="3" height="45"
                fill="#bd8c54"/>
            <path d="M10 8H28V32H10L4 26V14Z"
                fill="#a8b5bd"/>
            <path d="M36 8H54L60 14V26L54 32H36Z"
                fill="#a8b5bd"/>
            <path d="M10 8H15V32H10L4 26V14Z"
                fill="#e1e8ed"/>
            <path d="M49 8H54L60 14V26L54 32H49Z"
                fill="#e1e8ed"/>
            <rect x="27" y="10" width="10" height="22"
                fill="#687780"/>
        </g>
    `,

    club: `
        <g transform="rotate(35 32 32)">
            <path d="M22 4H42V10H46V30H40V38H36V60H28V38H24V30H18V10H22Z"
                fill="#70451f"/>
            <path d="M24 8H40V14H42V28H36V36H32V56H30V36H28V28H22V14H24Z"
                fill="#bd8c54"/>
            <path d="M24 12H28V28H24Z"
                fill="#dfb67d"/>
            <path d="M34 16H38V28H34Z"
                fill="#79512e"/>
        </g>
    `
};

function getWeaponIcon(type) {
    return `
        <svg viewBox="0 0 64 64"
            width="80" height="80"
            shape-rendering="crispEdges">
            ${weaponIcons[type] || ""}
        </svg>
    `;
}
