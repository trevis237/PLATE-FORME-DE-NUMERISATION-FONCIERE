const mongoose = require('mongoose');

const terrainSchema = new mongoose.Schema({
    numeroTitre: { type: String, required: true, unique: true },
    superficie: { type: Number, required: true },
    adresse: { type: String },
    quartier: { type: String },
    ville: { type: String },
    region: { type: String },
    latitude: { type: String },
    longitude: { type: String },
    description: { type: String },

     proprietaireId: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur', required: true },

     notaireId: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur', required: true },
    geometreId: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur', required: true },

    // NOUVEAU : L'ancien propriétaire (peut être null si c'est le 1er titre)
    proprietairePrecedentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur' },

  statut: { 
        type: String, 
        enum: [
            'CERTIFIE',            // Le notaire a validé le titre, c'est officiel
            'NON VERIFIE',        // Etape 1 : Le proprio a ajouté le terrain
            'EN COURS DE VERIF',  // Etape 2 : Le notaire/géomètre regarde
            'VERIFIE',            // Etape 3 : Le notaire a validé le titre
            'EN VENTE',           // Etape 4 : Prêt à être acheté
            'EN COURS DE TRANSACTION', 
            'VENDU', 
            'EN LITIGE'
        ], 
        default: 'NON VERIFIE' 
    }
},{ timestamps: true });

module.exports = mongoose.model('Terrain', terrainSchema);