// src/controllers/quizController.js
const { getQuestionsFromDB, getTribeByName, saveUserResult } = require('../services/supabaseService');
const { calculateTribe } = require('../utils/calculationService');

// ─── Constants ────────────────────────────────────────────────────────────────

const REQUIRED_ANSWER_COUNT = 12;
const VALID_ANSWER_OPTIONS = new Set(['A', 'B', 'C', 'D']);

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Strips internal fields from a question before sending to the client.
 * @param {Object} question
 * @returns {Object}
 */
const sanitizeQuestion = (question) => ({
    id: question.id,
    text: question.text,
    options: question.options.map(({ id, text }) => ({ id, text })),
});

/**
 * Validates the answers array from the request body.
 * @param {unknown} answers
 * @returns {{ valid: boolean, error?: string }}
 */
const validateAnswers = (answers) => {
    if (!answers) {
        return { valid: false, error: 'Les réponses sont requises' };
    }

    if (!Array.isArray(answers)) {
        return { valid: false, error: 'Les réponses doivent être un tableau' };
    }

    if (answers.length !== REQUIRED_ANSWER_COUNT) {
        return {
            valid: false,
            error: `${REQUIRED_ANSWER_COUNT} réponses sont requises (${answers.length} reçues)`,
        };
    }

    const allValid = answers.every((a) => VALID_ANSWER_OPTIONS.has(a));
    if (!allValid) {
        return { valid: false, error: 'Les réponses doivent être A, B, C ou D' };
    }

    return { valid: true };
};

/**
 * Formats tribe details for the API response.
 * @param {Object} tribe
 * @returns {Object}
 */
const formatTribeDetails = (tribe) => ({
    name: tribe.name,
    title: tribe.title,
    description: tribe.description,
    colors: {
        primary: tribe.color_primary,
        secondary: tribe.color_secondary,
    },
});

// ─── Controllers ──────────────────────────────────────────────────────────────

/**
 * GET /api/questions
 * Returns all quiz questions, sanitized for public consumption.
 */
const getQuestions = async (req, res) => {
    try {
        console.log('📥 GET /api/questions');

        const questions = await getQuestionsFromDB();
        const publicQuestions = questions.map(sanitizeQuestion);

        console.log(`✅ ${publicQuestions.length} questions envoyées`);

        res.json({
            success: true,
            total: publicQuestions.length,
            questions: publicQuestions,
        });

    } catch (error) {
        console.error('❌ [getQuestions]:', error);
        res.status(500).json({
            success: false,
            error: 'Erreur lors de la récupération des questions',
        });
    }
};

/**
 * POST /api/quiz/submit
 * Validates answers, calculates the tribe, saves anonymously, and returns the result.
 */
const submitQuiz = async (req, res) => {
    try {
        console.log('📥 POST /api/quiz/submit', req.body);

        const { answers } = req.body;

        // Validate answers
        const { valid, error } = validateAnswers(answers);
        if (!valid) {
            console.log('❌ Validation échouée:', error);
            return res.status(400).json({ success: false, error });
        }

        console.log('✅ Validation passée');

        // Calculate result
        const tribeName = calculateTribe(answers);
        console.log(`🎉 Tribu calculée: ${tribeName}`);

        // Fetch tribe details
        const tribeDetails = await getTribeByName(tribeName);
        console.log(`✅ Détails récupérés: ${tribeDetails.name}`);

        // ✅ Sauvegarde automatique et anonyme (sans attendre la réponse)
        saveUserResult('Anonyme', answers, tribeDetails.id)
            .then(() => console.log('✅ Sauvegarde asynchrone réussie'))
            .catch(err => console.warn('⚠️ Sauvegarde asynchrone échouée:', err.message));

        // Répondre immédiatement sans attendre la sauvegarde
        res.json({
            success: true,
            tribe: tribeName,
            details: formatTribeDetails(tribeDetails),
            redirectUrl: `/result/${tribeName.toLowerCase()}`,
        });

    } catch (error) {
        console.error('❌ [submitQuiz]:', error.message);
        console.error(error.stack);
        res.status(500).json({
            success: false,
            error: 'Erreur lors du calcul du résultat',
        });
    }
};

// ─── Exports ──────────────────────────────────────────────────────────────────

module.exports = {
    getQuestions,
    submitQuiz,
};