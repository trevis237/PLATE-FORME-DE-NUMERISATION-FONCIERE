const Terrain = require('../models/Terrains');
const Document = require('../models/Document');
const DossierTransaction = require('../models/DossierTransaction');
const Utilisateur = require('../models/Utilisateur');
const sendEmail = require('../utils/sendEmail');

// ajouter un terrain
exports.ajouterTerrain = async (req, res) => {
    try {
        const { numeroTitre, superficie, adresse, quartier, ville, 
            proprietaireId, urlTitreFoncier, urlCNI, notaireId, geometreId  } = req.body;

            // Les fichiers uploadés (grâce à Multer)
        const files = req.files;
        console.log('Fichiers reçus:', files);

        // Vérifier si le terrain existe déjà
        const terrainExistant =await Terrain.findOne({ numeroTitre });
        if(terrainExistant){
            return res.status(400).json({ message: 'Un terrain avec ce numéro de titre existe déjà.' });
        }

        const nouveauTerrain = new Terrain({
            numeroTitre, superficie, adresse, quartier, ville, 
            proprietaireId, notaireId, geometreId 
        });
        await nouveauTerrain.save();

         // 3. Sauvegarder les fichiers dans la table Document
        // Si le gars a envoyé une CNI
        if (files && files['cni']) {
            await Document.create({
                type_doc: 'CNI',
                url: files['cni'][0].path, // Le chemin du fichier sur ton ordinateur
                terrainId: nouveauTerrain._id,
                emetteurId: proprietaireId
            });
        }

         // Si le gars a envoyé le Titre Foncier
        if (files && files['titreFoncier']) {
            await Document.create({
                type_doc: 'TITRE_FONCIER',
                url: files['titreFoncier'][0].path,
                terrainId: nouveauTerrain._id,
                emetteurId: proprietaireId
            });
        }

         // Si le gars a envoyé la Preuve de paiement
        if (files && files['preuvePaiement']) {
            await Document.create({
                type_doc: 'PREUVE_PAIEMENT',
                url: files['preuvePaiement'][0].path,
                terrainId: nouveauTerrain._id,
                emetteurId: proprietaireId
            });
        }

        //envoie des mails 
        const geometre = await Utilisateur.findById(geometreId);
        const notaire = await Utilisateur.findById(notaireId);

        //envoyer un mail au notaire
        if(notaire) {
            await sendEmail ({
                email: notaire.email,
                subject: "Nouveau terrain à vérifier - Rôle Notaire",
                message: `Bonjour Maître ${notaire.nom},
                \n\nUn propriétaire a ajouté le terrain N° ${numeroTitre} 
                et vous a choisi pour vérifier l'authenticité de son titre foncier.
                \nMerci de vous connecter à la plateforme pour entamer les vérifications.
                \n\nCordialement,\nL'équipe.`
            })
        }

        //mail pour le geometre
        if(geometre) {
            await sendEmail({
                email: geometre.email,
                 subject: "Nouvelle mission de bornage - Rôle Géomètre",
                message: `Bonjour M. ${geometre.nom},
                \n\nVous avez été désigné comme géomètre pour aller mesurer et 
                vérifier les bornes du terrain N° ${numeroTitre}.
                \nMerci de vous organiser pour la descente sur le terrain.
                \n\nCordialement,\nL'équipe.`
            })
        }

         res.status(201).json({ 
            message: 'Terrain ajouté avec succès ! Notaire et Géomètre ont été notifiés par email.', 
            terrain: nouveauTerrain 
        });

    }catch (error) {
        res.status(500).json({ message: 'Erreur lors de l\'ajout du terrain, erreur: ' + error.message });
    }
};

exports.certifierTerrain = async (req, res) => {
    try {
        const {terrainId, notaireId} = req.body;

        const file = req.file; // Le fichier uploadé (titre de propriete)

        if(!file) {
            return res.status(400).json({ message: 'Aucun fichier téléchargé. Veuillez uploader le certificat de propriété (PDF ou Image).' });
        }

        const terrain = await Terrain.findById(terrainId);
        if(!terrain) {
            return res.status(404).json({ message: 'Terrain non trouvé.' });
        }

        //verifier si c'est bien le notaire assigne a ce terrain qui fait l'action
        if(terrain.notaireId.toString() !== notaireId) {
            return res.status(403).json({ message: "Action refusée : Vous n'êtes pas le notaire assigné à ce terrain." });
        }

        // Sauvegarder le document du certificat de propriété 
        await Document.create({
            type_doc: 'CERTIFICAT_PROPRIETE',
            url: file.path,
            terrainId: terrain._id,
            emmeteurId: notaireId,
            est_valide: true
        });

        //changer de statut
        terrain.statut = 'CERTIFIE';
        await terrain.save();

        //envoyer un mail au proprietaire pour lui annoncer la bonne nouvelle (Vendeur)
        const proprietaire = await Utilisateur.findById(terrain.proprietaireId);
        if (proprietaire) {
            await sendEmail({
                email: proprietaire.email,
                subject: "🎉 Bonne nouvelle ! Votre terrain est certifié",
                message: `Bonjour ${proprietaire.nom},\n\nLe notaire a vérifié et certifié l'authenticité de votre terrain N° ${terrain.numeroTitre}.\nLe statut de votre terrain est désormais "CERTIFIE".\n\nMerci pour votre confiance,\nL'équipe.`
            });
        }

         res.status(200).json({ 
            message: "Le terrain a été certifié avec succès et le propriétaire a été notifié par email !", 
            terrain 
        });

    }catch (error) {
        res.status(500).json({ message: "Erreur lors de la certification du terrain", erreur: error.message });
    }
}

exports.changerStatutTerrain = async (req, res) => {
    try {
        const {numeroTitre} = req.params;
        const { nouveauStatut } = req.body;

        const terrain = await Terrain.findOne({ numeroTitre });
        if (!terrain) {
            return res.status(404).json({ message: 'Terrain non trouvé.' });
        }
        terrain.statut = nouveauStatut;
        await terrain.save();

        res.status(200).json({ message: 'Statut du terrain mis à jour avec succès', terrain });
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur", erreur: error.message });
    }
};

// acheter un terrain
exports.acheterTerrain = async (req, res) => {
    try {
        const { numeroTitre, nouveauProprietaire } = req.body;

        const terrain = await Terrain.findOne({ numeroTitre });
        if (!terrain) {
            return res.status(404).json({ message: 'Terrain non trouvé.' });
        }
        if (terrain.statut === 'VENDU') {
            return res.status(409).json({ message: "ATTENTION: Ce terrain a déjà été vendu à: "+ terrain.proprietaireActuel });
            bloque: true
        }

        // mise a jours du proprietaire precedent et du proprietaire actuel
        // terrain.proprietairePrecedent = terrain.proprietaireActuel;
        terrain.proprietaireActuel = nouveauProprietaire;
        terrain.statut = 'VENDU';
        await terrain.save();

        res.status(200).json({ message: 'Terrain acheté avec succès', terrain });

    } catch(error) {
        res.status(500).json({ message: "Erreur serveur", erreur: error.message});
    }
};

// lister tous les terrains
exports.listerTerrains = async (req, res) => {
    try {
        const terrains = await Terrain.find();

        res.status(200).json({ terrains });
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur", erreur: error.message });
    }
};

exports.rechercherTerrain = async (req, res) => {
    try {
        const { numeroTitre } = req.params;

        const terrain = await Terrain.findOne({ numeroTitre });
        if (!terrain) {
            return res.status(404).json({ message: 'Terrain non trouvé.' });
        }
        res.status(200).json({ terrain });
    } catch (error) {
        res.status(500).json({ message: "Erreur serveur", erreur: error.message });
    }
};

