const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Configuration de multer pour le stockage des fichiers
// Créer le dossier "uploads" s'il n'existe pas déjà
const uploadDir = '/uploads';
if(!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir);
}

// configuration du stockage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir); // Dossier de destination pour les fichiers téléchargés
    },
    filename: function (req, file, cb) {
        // renommer le fichier pour éviter les conflits de noms ex: terrain-1234567890.jpg
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

// accepter uniquement les fichiers images et pdf
const fileFilter = (req, file, cb) => {
    if(file.mimetype.startsWith('image/') || file.mimetype === 'application/pdf'){ 
        cb(null, true);
    } else {
        cb(new Error('Fichier non supporté. Seules les images et les PDF sont autorisés.'), false);
    }
};

const upload = multer({ storage: storage, fileFilter: fileFilter }); // Middleware pour gérer les uploads de fichiers, à utiliser dans les routes où nécessaire

module.exports = upload;