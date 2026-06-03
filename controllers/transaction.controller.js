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

exports.finaliserAchat = async (req, res) => {
    try {
        const { dossierId } = req.body;
        const dossier = await DossierTransaction.findById(dossierId);
        if (!dossier) {
            return res.status(404).json({ message: 'Dossier de transaction non trouvé.' });
        }
        dossier.statut = 'FINALISE';
        await dossier.save();
        res.status(200).json({ message: 'Achat finalisé avec succès', dossier });
    } catch (error) {
        res.status(500).json({ message: 'Erreur lors de la finalisation de la transaction, erreur: ' + error.message });
    }
};
exports.consulterTransactions = async (req, res) => {
    try {
        const { utilisateurId } = req.params;
        const transactions = await DossierTransaction.find({ $or: [{ acheteurId: utilisateurId }, { vendeurId: utilisateurId }] });
        res.status(200).json({ transactions });
    } catch (error) {
        res.status(500).json({ message: 'Erreur lors de la recherche des transactions, erreur: ' + error.message });
    }
};
exports.consulterDetailsTransaction = async (req, res) => {
    try {
        const { transactionId } = req.params;
        const transaction = await DossierTransaction.findById(transactionId);
        if (!transaction) {
            return res.status(404).json({ message: 'Transaction non trouvée.' });
        }
        res.status(200).json({ transaction });
    } catch (error) {
        res.status(500).json({ message: 'Erreur lors de la recherche des transactions, erreur: ' + error.message });
    }
};
exports.annulerTransaction = async (req, res) => {
    try {
        const { transactionId } = req.params;
        const transaction = await DossierTransaction.findById(transactionId);
        if (!transaction) {
            return res.status(404).json({ message: 'Transaction non trouvée.' });
        }
        transaction.statut = 'ANNULE';
        await transaction.save();
        res.status(200).json({ message: 'Transaction annulée avec succès', transaction });
    } catch (error) {
        res.status(500).json({ message: 'Erreur lors de l\'annulation de la transaction, erreur: ' + error.message });
    }
};
exports.listerToutesTransactions = async (req, res) => {
    try {
        const transactions = await DossierTransaction.find();
        res.status(200).json({ transactions });
    } catch (error) {
        res.status(500).json({ message: 'Erreur lors de la recherche des transactions, erreur: ' + error.message });
    }
};
exports.rechercherTransactionsParStatut = async (req, res) => {
    try {
        const { statut } = req.query;
        const transactions = await DossierTransaction.find({ statut });
        res.status(200).json({ transactions });
    } catch (error) {
        res.status(500).json({ message: 'Erreur lors de la recherche des transactions, erreur: ' + error.message });
    }
};
exports.mettreAJourStatutTransaction = async (req, res) => {
    try {
        const { transactionId } = req.params;
        const { nouveauStatut } = req.body;
        const transaction = await DossierTransaction.findById(transactionId);
        if (!transaction) {
            return res.status(404).json({ message: 'Transaction non trouvée.' });
        }
        transaction.statut = nouveauStatut;
        await transaction.save();
        res.status(200).json({ message: 'Statut de la transaction mis à jour avec succès', transaction });
    } catch (error) {
        res.status(500).json({ message: 'Erreur lors de la mise à jour du statut de la transaction, erreur: ' + error.message });
    }
};

