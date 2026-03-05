// src/routes/api.js
const express = require('express');
const router = express.Router();

// Import des contrôleurs
const quizController = require('../controllers/quizController');
const tribeController = require('../controllers/tribeController');
const imageController = require('../controllers/imageController');

// Routes GET (qui fonctionnent déjà)
router.get('/ping', (req, res) => {
    res.json({ message: 'pong', timestamp: new Date().toISOString() });
});

router.get('/questions', quizController.getQuestions);
router.get('/tribe/:name', tribeController.getTribe);
router.get('/tribes', tribeController.getAllTribes);

// ✅ Routes POST (à vérifier)
router.post('/quiz/submit', quizController.submitQuiz);
router.post('/generate-image', imageController.generateImage);

module.exports = router;