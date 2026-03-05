// src/controllers/imageController.js
const path = require('path');
const fs = require('fs');

// ─── Constants ────────────────────────────────────────────────────────────────

const TEMPLATES_DIR = path.join(__dirname, '../../public/templates');
const ALLOWED_TRIBES = new Set(['fire', 'water', 'earth', 'air']); // 👈 adjust to your actual tribes

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Normalizes a tribe name to Title Case.
 * @param {string} tribe
 * @returns {string}
 */
const normalizeTribe = (tribe) =>
    tribe.charAt(0).toUpperCase() + tribe.slice(1).toLowerCase();

/**
 * Validates and sanitizes a tribe name.
 * Prevents path traversal attacks.
 * @param {string} tribe
 * @returns {{ valid: boolean, tribeName?: string, error?: string }}
 */
const validateTribe = (tribe) => {
    if (!tribe || typeof tribe !== 'string') {
        return { valid: false, error: 'Le nom de la tribu est requis' };
    }

    const trimmed = tribe.trim();

    if (!/^[a-zA-Z]+$/.test(trimmed)) {
        return { valid: false, error: 'Le nom de la tribu ne doit contenir que des lettres' };
    }

    const tribeName = normalizeTribe(trimmed);

    if (ALLOWED_TRIBES.size > 0 && !ALLOWED_TRIBES.has(tribeName.toLowerCase())) {
        return { valid: false, error: `Tribu inconnue : ${tribeName}` };
    }

    return { valid: true, tribeName };
};

/**
 * Resolves a template file path and checks it exists within the allowed directory.
 * @param {string} filename
 * @returns {string | null} Resolved path, or null if outside base dir
 */
const resolveTemplatePath = (filename) => {
    const resolved = path.resolve(TEMPLATES_DIR, filename);
    // Guard against path traversal
    if (!resolved.startsWith(path.resolve(TEMPLATES_DIR))) return null;
    return resolved;
};

/**
 * Sends a file if it exists, or calls next() with the given fallback handler.
 * @param {import('express').Response} res
 * @param {string} filePath
 * @param {() => void} notFoundHandler
 */
const sendFileOrFallback = (res, filePath, notFoundHandler) => {
    if (fs.existsSync(filePath)) {
        return res.sendFile(filePath);
    }
    notFoundHandler();
};

// ─── Controllers ──────────────────────────────────────────────────────────────

/**
 * POST /api/generate-image
 * Generates or serves a tribe template image.
 */
const generateImage = (req, res) => {
    try {
        const { tribe } = req.body;
        const { valid, tribeName, error } = validateTribe(tribe);

        if (!valid) {
            return res.status(400).json({ success: false, error });
        }

        const filename = `${tribeName.toLowerCase()}-template.png`;
        const templatePath = resolveTemplatePath(filename);

        if (!templatePath) {
            return res.status(400).json({ success: false, error: 'Chemin de fichier invalide' });
        }

        sendFileOrFallback(res, templatePath, () => {
            // TODO: replace with real image generation (e.g. sharp, canvas)
            res.status(202).json({
                success: true,
                message: `Image pour ${tribeName} en cours de génération (simulation)`,
                imageUrl: `/public/templates/${filename}`,
            });
        });

    } catch (error) {
        console.error('[generateImage] Unexpected error:', error);
        res.status(500).json({ success: false, error: "Erreur lors de la génération de l'image" });
    }
};

/**
 * GET /api/share-image/:tribe
 * Returns the shareable image for a tribe.
 */
const getShareImage = (req, res) => {
    try {
        const { tribe } = req.params;
        const { valid, tribeName, error } = validateTribe(tribe);

        if (!valid) {
            return res.status(400).json({ success: false, error });
        }

        const filename = `${tribeName.toLowerCase()}-share.png`;
        const imagePath = resolveTemplatePath(filename);

        if (!imagePath) {
            return res.status(400).json({ success: false, error: 'Chemin de fichier invalide' });
        }

        sendFileOrFallback(res, imagePath, () => {
            res.status(404).json({ success: false, error: 'Image non trouvée' });
        });

    } catch (error) {
        console.error('[getShareImage] Unexpected error:', error);
        res.status(500).json({ success: false, error: "Erreur lors de la récupération de l'image" });
    }
};

// ─── Exports ──────────────────────────────────────────────────────────────────

module.exports = {
    generateImage,
    getShareImage,
};