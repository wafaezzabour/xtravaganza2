// src/services/supabaseService.js
const supabase = require('../config/supabase');

/**
 * Récupère toutes les questions avec leurs options depuis Supabase
 */
async function getQuestionsFromDB() {
    console.log('📥 Récupération des questions depuis Supabase...');
    
    try {
        // Récupérer toutes les questions
        const { data: questions, error: questionsError } = await supabase
            .from('questions')
            .select(`
                id,
                question_number,
                text
            `)
            .order('question_number');

        if (questionsError) {
            console.error('❌ Erreur lors de la récupération des questions:', questionsError);
            throw questionsError;
        }

        console.log(`✅ ${questions.length} questions trouvées`);

        // Pour chaque question, récupérer ses options
        const questionsWithOptions = await Promise.all(
            questions.map(async (question) => {
                const { data: options, error: optionsError } = await supabase
                    .from('options')
                    .select(`
                        option_letter,
                        text,
                        tribe_id
                    `)
                    .eq('question_id', question.id)
                    .order('option_letter');

                if (optionsError) {
                    console.error(`❌ Erreur pour les options de la question ${question.question_number}:`, optionsError);
                    throw optionsError;
                }

                return {
                    id: question.question_number,
                    text: question.text,
                    options: options.map(opt => ({
                        id: opt.option_letter,
                        text: opt.text,
                        tribeId: opt.tribe_id
                    }))
                };
            })
        );

        return questionsWithOptions;
    } catch (error) {
        console.error('❌ Erreur dans getQuestionsFromDB:', error);
        throw error;
    }
}

/**
 * Récupère une tribu par son ID
 */
async function getTribeById(tribeId) {
    console.log(`📥 Récupération de la tribu ID: ${tribeId}...`);
    
    try {
        const { data, error } = await supabase
            .from('tribes')
            .select('*')
            .eq('id', tribeId)
            .single();

        if (error) {
            console.error(`❌ Erreur lors de la récupération de la tribu ${tribeId}:`, error);
            throw error;
        }

        return data;
    } catch (error) {
        console.error('❌ Erreur dans getTribeById:', error);
        throw error;
    }
}

/**
 * Récupère une tribu par son nom (Water, Earth, Air, Fire)
 */
async function getTribeByName(name) {
    console.log(`📥 Récupération de la tribu: ${name}...`);
    
    try {
        const { data, error } = await supabase
            .from('tribes')
            .select('*')
            .ilike('name', name)
            .single();

        if (error) {
            console.error(`❌ Erreur lors de la récupération de la tribu ${name}:`, error);
            throw error;
        }

        return data;
    } catch (error) {
        console.error('❌ Erreur dans getTribeByName:', error);
        throw error;
    }
}

/**
 * Sauvegarde un résultat utilisateur (optionnel)
 */
async function saveUserResult(userName, answers, tribeId) {
    console.log(`📥 Sauvegarde du résultat pour ${userName || 'anonyme'}...`);
    
    try {
        const { data, error } = await supabase
            .from('user_results')
            .insert([
                {
                    user_name: userName || 'anonymous',
                    answers: answers,
                    tribe_id: tribeId
                }
            ])
            .select();

        if (error) {
            console.error('❌ Erreur lors de la sauvegarde:', error);
            throw error;
        }

        console.log('✅ Résultat sauvegardé avec succès');
        return data;
    } catch (error) {
        console.error('❌ Erreur dans saveUserResult:', error);
        throw error;
    }
}

module.exports = {
    getQuestionsFromDB,
    getTribeById,
    getTribeByName,
    saveUserResult
};