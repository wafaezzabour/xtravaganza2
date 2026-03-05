// src/data/tribes.js
const { ELEMENTS } = require('./questions');

// ─── Types (JSDoc for editor autocomplete & safety) ───────────────────────────

/**
 * @typedef {Object} Stat
 * @property {string} label
 * @property {string} value
 */

/**
 * @typedef {Object} DressCode
 * @property {number} picks
 * @property {string[]} items
 * @property {string[]} styleDNA
 */

/**
 * @typedef {Object} Colors
 * @property {string} primary
 * @property {string} secondary
 * @property {string} accent
 */

/**
 * @typedef {Object} Tribe
 * @property {string} name
 * @property {string} title
 * @property {string} description
 * @property {Stat[]} stats
 * @property {DressCode} dressCode
 * @property {Colors} colors
 */

// ─── Data ─────────────────────────────────────────────────────────────────────

/** @type {Record<string, Tribe>} */
const tribes = Object.freeze({

    [ELEMENTS.WATER]: Object.freeze({
        name:        "WATER",
        title:       "You are Water",
        description: "You flow with effortless grace. Deep, intuitive, and emotionally connected, you create ripples of genuine connection.",
        stats: [
            { label: "Flowing Energy",        value: "100%" },
            { label: "Deep & Intuitive",      value: "100%" },
            { label: "Emotionally Connected", value: "100%" },
        ],
        dressCode: {
            picks:    6,
            items:    ["Flowing Dress", "Pearl Accessories", "Blue Linen Shirt", "Silver Jewelry", "Sheer Layers", "Ocean-inspired Prints"],
            styleDNA: ["Fluid", "Intuitive", "Deep Blue", "Emotional", "Graceful"],
        },
        colors: {
            primary:   "#4A90E2",
            secondary: "#7BC8FF",
            accent:    "#2C3E50",
        },
    }),

    [ELEMENTS.EARTH]: Object.freeze({
        name:        "EARTH",
        title:       "You are Earth",
        description: "You're the foundation everyone grounds to. Authentic, steady, and deeply connected to what matters most.",
        stats: [
            { label: "Grounded Energy",    value: "100%" },
            { label: "Authentic & Steady", value: "100%" },
            { label: "Deeply Connected",   value: "100%" },
        ],
        dressCode: {
            picks:    6,
            items:    ["Linen Wide Pants", "Rust Wrap Dress", "Ankle Boots", "Knit Layers", "Logo Hoodie", "Synthetic Fur"],
            styleDNA: ["Grounded", "Natural", "Teal", "Authentic", "Textured"],
        },
        colors: {
            primary:   "#8B6B4D",
            secondary: "#C3A88C",
            accent:    "#5D3A1A",
        },
    }),

    [ELEMENTS.AIR]: Object.freeze({
        name:        "AIR",
        title:       "You are Air",
        description: "You're free-spirited and ever-changing. Creative, curious, and impossible to pin down. You bring fresh ideas wherever you go.",
        stats: [
            { label: "Free Energy",       value: "100%" },
            { label: "Creative & Curious", value: "100%" },
            { label: "Ever-Changing",     value: "100%" },
        ],
        dressCode: {
            picks:    6,
            items:    ["Sheer Blouse", "Flowing Skirt", "Light Scarf", "Feather Accessories", "Pastel Layers", "Airy Fabrics"],
            styleDNA: ["Free", "Creative", "Light Blue", "Curious", "Ethereal"],
        },
        colors: {
            primary:   "#E8E8E8",
            secondary: "#C0C0C0",
            accent:    "#A9C9E0",
        },
    }),

    [ELEMENTS.FIRE]: Object.freeze({
        name:        "FIRE",
        title:       "You are Fire",
        description: "You're passionate and intense. Dynamic, bold, and you light up every room you enter. Your energy is contagious and unstoppable.",
        stats: [
            { label: "Burning Energy",     value: "100%" },
            { label: "Passionate & Bold",  value: "100%" },
            { label: "Dynamic Energy",     value: "100%" },
        ],
        dressCode: {
            picks:    6,
            items:    ["Red Leather Jacket", "Flame Print Top", "Bold Accessories", "Statement Boots", "Warm Layers", "Metallic Details"],
            styleDNA: ["Bold", "Passionate", "Red", "Dynamic", "Intense"],
        },
        colors: {
            primary:   "#E55B3C",
            secondary: "#F79D7C",
            accent:    "#C0392B",
        },
    }),

});

// ─── Exports ──────────────────────────────────────────────────────────────────

module.exports = tribes;