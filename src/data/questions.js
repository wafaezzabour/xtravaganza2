// src/data/questions.js

// ─── Constants ────────────────────────────────────────────────────────────────

const ELEMENTS = Object.freeze({
    WATER: 'Water',
    EARTH: 'Earth',
    AIR:   'Air',
    FIRE:  'Fire',
});

// ─── Data ─────────────────────────────────────────────────────────────────────

const questions = Object.freeze([
    {
        id: 1,
        text: "You arrive at the festival, what do you do first?",
        options: [
            { id: 'A', text: "Check the vibe",                            element: ELEMENTS.WATER },
            { id: 'B', text: "Find your spot and settle",                 element: ELEMENTS.EARTH },
            { id: 'C', text: "Explore everywhere like a lost tourist",    element: ELEMENTS.AIR   },
            { id: 'D', text: "Run to the stage like it's urgent",         element: ELEMENTS.FIRE  },
        ],
    },
    {
        id: 2,
        text: "Your natural energy is like...",
        options: [
            { id: 'A', text: "Chill but drama possible",                  element: ELEMENTS.WATER },
            { id: 'B', text: "Nothing moves you (not even 40°)",          element: ELEMENTS.EARTH },
            { id: 'C', text: "Everywhere, never in the same place",       element: ELEMENTS.AIR   },
            { id: 'D', text: "Battery but 200% intensity",                element: ELEMENTS.FIRE  },
        ],
    },
    {
        id: 3,
        text: "If your soul was a landscape:",
        options: [
            { id: 'A', text: "Moonlight reflecting quietly",              element: ELEMENTS.WATER },
            { id: 'B', text: "Zen desert version 'don't talk to me'",    element: ELEMENTS.EARTH },
            { id: 'C', text: "Sky clouds + weird ideas",                  element: ELEMENTS.AIR   },
            { id: 'D', text: "Full August sun with no sunscreen",         element: ELEMENTS.FIRE  },
        ],
    },
    {
        id: 4,
        text: "At a party you're the one who:",
        options: [
            { id: 'A', text: "Laughing at everything for no reason",                    element: ELEMENTS.WATER },
            { id: 'B', text: "Just chilling in one spot",                               element: ELEMENTS.EARTH },
            { id: 'C', text: "Disappears then comes back with 5 new friends",           element: ELEMENTS.AIR   },
            { id: 'D', text: "Starts 'ARE WE MOVING OR WHAT??' every 10 minutes",      element: ELEMENTS.FIRE  },
        ],
    },
    {
        id: 5,
        text: "Your relationship with music:",
        options: [
            { id: 'A', text: "Eyes closed, living the moment",            element: ELEMENTS.WATER },
            { id: 'B', text: "You nod seriously like a DJ",               element: ELEMENTS.EARTH },
            { id: 'C', text: "You dance weirdly but with confidence",     element: ELEMENTS.AIR   },
            { id: 'D', text: "You jump like the floor insulted you",      element: ELEMENTS.FIRE  },
        ],
    },
    {
        id: 6,
        text: "You make decisions with:",
        options: [
            { id: 'A', text: "Your heart first, logic later",             element: ELEMENTS.WATER },
            { id: 'B', text: "A mental Excel sheet",                      element: ELEMENTS.EARTH },
            { id: 'C', text: "Your mystical kinda weird intuition",       element: ELEMENTS.AIR   },
            { id: 'D', text: "Let's go, we'll see what happens",          element: ELEMENTS.FIRE  },
        ],
    },
    {
        id: 7,
        text: "Your festival outfit:",
        options: [
            { id: 'A', text: "Take a Pinterest look and bring it to life", element: ELEMENTS.WATER },
            { id: 'B', text: "Simple but clean",                           element: ELEMENTS.EARTH },
            { id: 'C', text: "No one understands today, trend tomorrow",   element: ELEMENTS.AIR   },
            { id: 'D', text: "Full main character energy",                 element: ELEMENTS.FIRE  },
        ],
    },
    {
        id: 8,
        text: "Your bag contains:",
        options: [
            { id: 'A', text: "Snacks + random useful stuff",              element: ELEMENTS.WATER },
            { id: 'B', text: "Powerbank + everything organized",          element: ELEMENTS.EARTH },
            { id: 'C', text: "Random unexplained objects",                element: ELEMENTS.AIR   },
            { id: 'D', text: "Nothing. You live dangerously.",            element: ELEMENTS.FIRE  },
        ],
    },
    {
        id: 9,
        text: "What you're really looking for at the festival:",
        options: [
            { id: 'A', text: "Connections + soft memories",               element: ELEMENTS.WATER },
            { id: 'B', text: "Peace + not too much chaos",                element: ELEMENTS.EARTH },
            { id: 'C', text: "Adventure + 'you never know'",              element: ELEMENTS.AIR   },
            { id: 'D', text: "Adrenaline + losing 3% of your hearing",   element: ELEMENTS.FIRE  },
        ],
    },
    {
        id: 10,
        text: "Your festival energy:",
        options: [
            { id: 'A', text: "Super chill",   element: ELEMENTS.WATER },
            { id: 'B', text: "Easy going",    element: ELEMENTS.EARTH },
            { id: 'C', text: "Chaotic fun",   element: ELEMENTS.AIR   },
            { id: 'D', text: "Full energy",   element: ELEMENTS.FIRE  },
        ],
    },
    {
        id: 11,
        text: "Your role in the group:",
        options: [
            { id: 'A', text: "Free therapist",      element: ELEMENTS.WATER },
            { id: 'B', text: "Responsible parent",  element: ELEMENTS.EARTH },
            { id: 'C', text: "Permanent tourist",   element: ELEMENTS.AIR   },
            { id: 'D', text: "War chief",           element: ELEMENTS.FIRE  },
        ],
    },
    {
        id: 12,
        text: "At the end of the night you want to be:",
        options: [
            { id: 'A', text: "Emotionally fulfilled",    element: ELEMENTS.WATER },
            { id: 'B', text: "Proud you survived",       element: ELEMENTS.EARTH },
            { id: 'C', text: "Inspired + wild ideas",    element: ELEMENTS.AIR   },
            { id: 'D', text: "Destroyed but legendary",  element: ELEMENTS.FIRE  },
        ],
    },
]);

// ─── Exports ──────────────────────────────────────────────────────────────────

module.exports = { questions, ELEMENTS };