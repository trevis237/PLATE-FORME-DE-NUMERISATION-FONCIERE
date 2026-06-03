const express = require('express');
const upload = require('../middlewares/upload');
const { ajouterTerrain, acheterTerrain, listerTerrains, rechercherTerrain, changerStatutTerrain } = require('../controllers/terrain.controllers');
const router = express.Router();

// ajouterTerrain
router.post('/ajouter', upload.fields([
     { name: 'cni', maxCount: 1 },
    { name: 'titreFoncier', maxCount: 1 },
    { name: 'preuvePaiement', maxCount: 1 }
]),
     ajouterTerrain);

router.post('/acheter', acheterTerrain);

router.get('/', listerTerrains);

router.get('/rechercher/:numeroTitre', rechercherTerrain);

router.patch('/changer-statut/:numeroTitre', changerStatutTerrain);


module.exports = router;