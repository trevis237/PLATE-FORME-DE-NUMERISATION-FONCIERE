const mongoose = require('mongoose');

const terrainSchema = new mongoose.Schema({
    numeroTitre: {
        type: String,
        required: true,
        unique: true //empeche de creer deux terrains avec le meme numero de titre
    },
    superficie: { type: Number, required: true },
    localisation: { type: String, required: true },
    proprietaireActuel: { type: String, required: true },
    proprietairePrecedent: { type: String, required: true },
    statut: { type: String, 
        enum: ['EN VENTE', 'VENDU', 'EN LITIGE'], 
        default: 'EN VENTE' 
    }
},{ timestamps: true });

module.exports = mongoose.model('Terrain', terrainSchema);