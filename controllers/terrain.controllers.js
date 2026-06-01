const Terrain = require('../models/terrains');

// ajouter un terrain
exports.ajouterTerrain = async (req, res) => {
    try {
        const { numeroTitre, superficie, localisation, proprietaireActuel, proprietairePrecedent } = req.body;

        // Vérifier si le terrain existe déjà
        const terrainExistant =await Terrain.findOne({ numeroTitre });
        if(terrainExistant){
            return res.status(400).json({ message: 'Un terrain avec ce numéro de titre existe déjà.' });
        }

        const nouveauTerrain = new Terrain({
            numeroTitre,
            superficie,
            localisation,
            proprietaireActuel,
            proprietairePrecedent
        });
        await nouveauTerrain.save();
        res.status(201).json({ message: 'Terrain ajouté avec succès', terrain: nouveauTerrain });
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

