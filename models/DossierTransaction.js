const mongoose = require('mongoose');

const dossierTransactionSchema = new mongoose.Schema({
    terrainId: { type: mongoose.Schema.Types.ObjectId, ref: 'Terrain', required: true },
    acheteurId: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur', required: true },
    notaireId: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur' }, // notaire qui va valider les documents, optionnel au début
    geometreId: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur' }, // geometre qui va faire le PV de bornage, optionnel au début

    montant_sequestre: { type: Number, default: 0 }, // montant que l'acheteur verse en attendant la validation du notaire

     statut: {
        type: String,
        enum: ['INITIE', 'DOCUMENTS_EN_ATTENTE', 'SIGNATURE_EN_COURS', 'FINALISE', 'ANNULE'],
        default: 'INITIE'
    }
}, { timestamps: true });

module.exports = mongoose.model('DossierTransaction', dossierTransactionSchema);