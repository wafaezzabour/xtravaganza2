// src/utils/calculationService.js
const { ELEMENTS } = require('../data/questions');

// ─── Constants ────────────────────────────────────────────────────────────────

/** Maps answer option letters to their corresponding element. */
const ANSWER_TO_ELEMENT = Object.freeze({
    A: ELEMENTS.WATER,
    B: ELEMENTS.EARTH,
    C: ELEMENTS.AIR,
    D: ELEMENTS.FIRE,
});

/** Zero-score template — built from ELEMENTS so it stays in sync automatically. */
const EMPTY_SCORES = Object.freeze(
    Object.fromEntries(Object.values(ELEMENTS).map((el) => [el, 0]))
);

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Counts how many times each element appears in the answers array.
 * @param {string[]} answers
 * @returns {Record<string, number>}
 */
const tallyScores = (answers) =>
    answers.reduce((scores, answer) => {
        const element = ANSWER_TO_ELEMENT[answer];
        if (element) scores[element]++;
        return scores;
    }, { ...EMPTY_SCORES });

/**
 * Returns all elements that share the highest score.
 * @param {Record<string, number>} scores
 * @returns {string[]}
 */
const getTopElements = (scores) => {
    const max = Math.max(...Object.values(scores));
    return Object.entries(scores)
        .filter(([, score]) => score === max)
        .map(([element]) => element);
};

/**
 * Breaks a tie by returning the element that appears first in the answers.
 * @param {string[]} answers
 * @param {string[]} candidates
 * @returns {string}
 */
const breakTie = (answers, candidates) => {
    const set = new Set(candidates);
    const winner = answers.map((a) => ANSWER_TO_ELEMENT[a]).find((el) => set.has(el));
    // winner will always be found since candidates come from the answers themselves
    return winner ?? candidates[0];
};

// ─── Main ─────────────────────────────────────────────────────────────────────

/**
 * Calculates the winning tribe from an array of 12 answers.
 * Ties are broken by first appearance in the answer sequence.
 *
 * @param {string[]} answers - Array of 12 answers, each one of 'A' | 'B' | 'C' | 'D'
 * @returns {string} Tribe name — one of ELEMENTS.WATER | EARTH | AIR | FIRE
 */
const calculateTribe = (answers) => {
    const scores     = tallyScores(answers);
    const topElements = getTopElements(scores);

    console.log('[calculateTribe] scores:', scores);

    if (topElements.length === 1) {
        return topElements[0];
    }

    const winner = breakTie(answers, topElements);
    console.log(`[calculateTribe] tie-break → ${winner}`);
    return winner;
};

// ─── Exports ──────────────────────────────────────────────────────────────────

module.exports = { calculateTribe };