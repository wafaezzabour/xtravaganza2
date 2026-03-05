// src/app.js
const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 3001;

// ✅ Configuration CORS complète et correcte
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:3000', 'http://127.0.0.1:5173'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// ✅ Middleware pour parser le JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Fichiers statiques
app.use('/public', express.static(path.join(__dirname, '../public')));

// ✅ Routes API
app.use('/api', apiRoutes);

// ✅ Route de test
app.get('/', (req, res) => {
    res.json({ 
        message: "🎉 Bienvenue sur l'API XTRAVAGANZA",
        version: "1.0.0",
        endpoints: {
            ping: "GET /api/ping",
            questions: "GET /api/questions",
            submitQuiz: "POST /api/quiz/submit",
            tribe: "GET /api/tribe/:name"
        }
    });
});

// ✅ Gestion des erreurs 404 (CORRIGÉ - sans wildcard)
app.use((req, res) => {
    res.status(404).json({ 
        error: "Route non trouvée",
        message: `L'URL ${req.method} ${req.originalUrl} n'existe pas`
    });
});

// ✅ Démarrage du serveur
app.listen(PORT, () => {
    console.log(`
    ╔════════════════════════════════════╗
    ║   🚀 Serveur XTRAVAGANZA démarré   ║
    ║   📡 Port: ${PORT}                  ║
    ║   🌐 http://localhost:${PORT}        ║
    ╚════════════════════════════════════╝
    `);
});