const Terrain = require('../models/Terrains');
const DossierTransaction = require('../models/DossierTransaction');
const sendEmail = require('../utils/sendEmail');
const utilisateur = require('../models/Utilisateur');

exports.initierAchat = async (req, res) => {
    try {
        const { terrainId, acheteurId, geometreId, notaireId } = req.body;

        const terrain = await Terrain.findById(terrainId);
        if (!terrain || terrain.statut !== 'EN VENTE') {
            return res.status(400).json({ message: 'Terrain non disponible pour la transaction.' });
        }  
        
         if (!terrain.proprietaireId) {
            return res.status(400).json({ message: "Dossier incomplet : Ce terrain n'a pas de propriétaire officiel enregistré dans le système." });
        }

         // On récupère l'ID du propriétaire directement depuis le terrain !
        const vendeurId = terrain.proprietaireId;

        // Créer le dossier de transaction

        const nouveauDossier = new DossierTransaction({
            terrainId,
            acheteurId,
            vendeurId,
            geometreId,
            notaireId,
            montant_sequestre: 0, // Initialement à 0, l'acheteur versera plus tard
        });

        await nouveauDossier.save();

        // mettre à jour le statut du terrain
        terrain.statut = 'EN COURS DE TRANSACTION';
        await terrain.save();

        // envoyer un email au notaire pour l'informer de la nouvelle transaction
        const notaire = await utilisateur.findById(notaireId);
        if (notaire) {
            const messageEmail = `
                Bonjour Maître ${notaire.nom},
                
                Un client souhaite acheter le terrain N° Titre: ${terrain.numeroTitre}.
                Vous avez été désigné comme notaire pour cette transaction.
                
                Merci de vous connecter sur la plateforme pour vérifier l'authenticité des documents liés à ce terrain.
                
                Cordialement,
                L'équipe de Numérisation Foncière.
            `;

            // envoyer l'email
            await sendEmail({
                email: notaire.email,
                subject: 'Nouvelle transaction en attente de validation',
                message: messageEmail
            });
        }
        res.status(201).json({ message: 'Achat initiée avec succès', 
        dossier: nouveauDossier 
    });
}catch (error) {
        res.status(500).json({ message: 'Erreur lors de l\'initiation de la transaction, erreur: ' + error.message });
}
};
