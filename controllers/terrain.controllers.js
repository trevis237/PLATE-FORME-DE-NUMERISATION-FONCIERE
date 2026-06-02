const Terrain = require('../models/Terrains');
const Document = require('../models/Document');
const DossierTransaction = require('../models/DossierTransaction');

// ajouter un terrain
exports.ajouterTerrain = async (req, res) => {
    try {
        const { numeroTitre, superficie, adresse, quartier, ville, 
            proprietaireId, urlTitreFoncier, urlCNI } = req.body;

            // Les fichiers uploadés (grâce à Multer)
        const files = req.files;
        console.log('Fichiers reçus:', files);

        // Vérifier si le terrain existe déjà
        const terrainExistant =await Terrain.findOne({ numeroTitre });
        if(terrainExistant){
            return res.status(400).json({ message: 'Un terrain avec ce numéro de titre existe déjà.' });
        }

        const nouveauTerrain = new Terrain({
            numeroTitre, superficie, adresse, quartier, ville, proprietaireId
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

         res.status(201).json({ 
            message: 'Terrain et documents ajoutés avec succès !', 
            terrain: nouveauTerrain 
        });

    }catch (error) {
        res.status(500).json({ message: 'Erreur lors de l\'ajout du terrain, erreur: ' + error.message });
    }
};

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

