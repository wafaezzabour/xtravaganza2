// src/config/supabase.js
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

// Vérifier que les variables d'environnement existent
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_KEY; // Utilise la clé service_role pour le backend

if (!supabaseUrl || !supabaseKey) {
    console.error('❌ ERREUR: Variables Supabase manquantes dans .env');
    console.error('   Assure-toi que SUPABASE_URL et SUPABASE_SERVICE_KEY sont définis');
    process.exit(1);
}

// Créer le client Supabase
const supabase = createClient(supabaseUrl, supabaseKey);

console.log('✅ Client Supabase initialisé');

module.exports = supabase;