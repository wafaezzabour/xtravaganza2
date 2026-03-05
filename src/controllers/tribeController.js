// src/controllers/tribeController.js
const tribes = require('../data/tribes');

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Normalizes a tribe name to Title Case.
 * NOTE: If you use this pattern across multiple controllers,
 * consider moving this to a shared utils/stringUtils.js helper.
 * @param {string} name
 * @returns {string}
 */
const normalizeTribeName = (name) =>
    name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();

/**
 * Validates a tribe name param from the request.
 * @param {unknown} name
 * @returns {{ valid: boolean, tribeKey?: string, error?: string }}
 */
const validateTribeName = (name) => {
    if (!name || typeof name !== 'string') {
        return { valid: false, error: 'Le nom de la tribu est requis' };
    }

    if (!/^[a-zA-Z]+$/.test(name.trim())) {
        return { valid: false, error: 'Le nom de la tribu ne doit contenir que des lettres' };
    }

    return { valid: true, tribeKey: normalizeTribeName(name.trim()) };
};

/**
 * Serializes a tribe entry for API responses.
 * Keeps the shape consistent between getTribe and getAllTribes.
 * @param {string} key
 * @param {Object} data
 * @returns {Object}
 */
const serializeTribe = (key, data) => ({
    name: key,
    ...data,
});

// ─── Controllers ──────────────────────────────────────────────────────────────

/**
 * GET /api/tribe/:name
 * Returns details for a single tribe by name.
 */
const getTribe = (req, res) => {
    try {
        const { valid, tribeKey, error } = validateTribeName(req.params.name);

        if (!valid) {
            return res.status(400).json({ success: false, error });
        }

        const tribe = tribes[tribeKey];

        if (!tribe) {
            return res.status(404).json({
                success: false,
                error: `Tribu "${tribeKey}" non trouvée`,
            });
        }

        res.json({
            success: true,
            tribe: serializeTribe(tribeKey, tribe),
        });

    } catch (error) {
        console.error('❌ [getTribe]:', error);
        res.status(500).json({
            success: false,
            error: 'Erreur lors de la récupération de la tribu',
        });
    }
};

/**
 * GET /api/tribes
 * Returns all tribes.
 */
const getAllTribes = (req, res) => {
    try {
        const allTribes = Object.entries(tribes).map(([key, data]) =>
            serializeTribe(key, data)
        );

        res.json({
            success: true,
            total: allTribes.length,
            tribes: allTribes,
        });

    } catch (error) {
        console.error('❌ [getAllTribes]:', error);
        res.status(500).json({
            success: false,
            error: 'Erreur lors de la récupération des tribus',
        });
    }
};

// ─── Exports ──────────────────────────────────────────────────────────────────

module.exports = {
    getTribe,
    getAllTribes,
};