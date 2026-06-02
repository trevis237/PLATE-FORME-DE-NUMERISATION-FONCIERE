const mongoose = require('mongoose');

const utilisateurSchema = new mongoose.Schema({
    nom: { type: String, required: true },
    prenom: { type: String },
    numero_cni: { type: String, unique: true },
    email: { type: String, required: true, unique: true },
    telephone: { type: String, required: true },
    adresse: { type: String },
    ville: { type: String },
    mot_de_passe: { type: String, required: true },
    photo_profil: { type: String }, // L'URL de la photo

    role: {
        type: String,
        enum: ['PROPRIETAIRE', 'ACHETEUR', 'NOTAIRE', 'GEOMETRE', 'ADMIN'],
        required: true
    },

    type_personnalite: {
        type: String,
        enum: ['PHYSIQUE', 'MORALE'],
        default: 'PHYSIQUE',
        required: true
    },

    nom_entreprise: { type: String }, // Pour les personnes morales
    numero_registre_commerce: { type: String, unique: true, sparse: true }, // Pour les personnes morales
    secteur_activite: { type: String }, // Pour les personnes morales
}, { timestamps: true });

module.exports = mongoose.model('Utilisateur', utilisateurSchema);