const mongoose = require('mongoose');

const documentShema = new mongoose.Schema({
    type_doc:
    {
        type: String,
        enum: ['TITRE_FONCIER', 'CERTIFICAT_PROPRIETE', 'PV_GEOMETRE', 'CONTRAT_VENTE', 'PREUVE_PAIEMENT'],
        required: true
    },
    url: { type: String, required: true }, //le lien vers le document stocké (ex: sur AWS S3, Cloudinary, etc.)
    est_valide: { type: Boolean, default: false }, //le notaire ou l'admin passera cette valeur à true après vérification

    // pour savoir a qui appartint le document
    terrainId: {type: mongoose.Schema.Types.ObjectId, ref: 'Terrain', required: true},

    // pour savoir qui a uploade ce document
    emmeteurId: {type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateurs', require: true}
}, { timestamps: true });

module.exports = mongoose.model('Document', documentShema);