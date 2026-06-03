const mongoose = require('mongoose');

const dossierTransactionSchema = new mongoose.Schema({
    terrainId: { type: mongoose.Schema.Types.ObjectId, ref: 'Terrain', required: true },
    acheteurId: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur', required: true },
    vendeurId: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur', required: true },
    notaireId: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur' }, // notaire qui va valider les documents, optionnel au début
    geometreId: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur' }, // geometre qui va faire le PV de bornage, optionnel au début

    montant_sequestre: { type: Number, default: 0 }, // montant que l'acheteur verse en attendant la validation du notaire

     statut: {
        type: String,
        enum: ['INITIE_EN_ATTENTE_NOTAIRE', // L'acheteur a cliqué, on attend le retour du notaire
            'DOCUMENTS_VALIDES',         // Le notaire a dit "C'est bon, tu peux payer"
            'DOCUMENTS_REJETES',         // Le notaire a trouvé un problème (Arnaque)
            'PAIEMENT_SOUMIS',           // L'acheteur a uploadé la preuve de paiement
            'FINALISE',                  // Le notaire a validé le paiement et clôturé
            'ANNULE'
        ],
        default: 'INITIE_EN_ATTENTE_NOTAIRE'
    }
}, { timestamps: true });

module.exports = mongoose.model('DossierTransaction', dossierTransactionSchema);