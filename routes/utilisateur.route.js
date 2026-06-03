const express = require('express');
const router = express.Router();
const { ajouterUtilisateur } = require('../controllers/utilisateur.controllers');

router.post('/ajouter', ajouterUtilisateur);

module.exports = router;