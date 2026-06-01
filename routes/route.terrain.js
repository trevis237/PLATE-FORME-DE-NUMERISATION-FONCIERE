const express = require('express');
const { ajouterTerrain, acheterTerrain, listerTerrains, rechercherTerrain, changerStatutTerrain } = require('../controllers/terrain.controllers');
const router = express.Router();
// ajouterTerrain
router.post('/ajouter', ajouterTerrain);

router.post('/acheter', acheterTerrain);

router.get('/', listerTerrains);

router.get('/rechercher/:numeroTitre', rechercherTerrain);

router.patch('/changer-statut/:numeroTitre', changerStatutTerrain);


module.exports = router;