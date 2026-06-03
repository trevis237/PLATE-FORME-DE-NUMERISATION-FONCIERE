const express = require('express');
const router = express.Router();
const { ajouterUtilisateur } = require('../controllers/utilisateur.controllers');
//route pour ajouter un utilisateur
router.post('/ajouter', ajouterUtilisateur);
//route pour obtenir un utilisateur par ID
const { getUtilisateurById } = require('../controllers/utilisateur.controllers');
router.get('/get/:id', getUtilisateurById);
//route pour mettre à jour un utilisateur
const { updateUtilisateur } = require('../controllers/utilisateur.controllers');
router.put('/update/:id', updateUtilisateur);
//route pour supprimer un utilisateur
const { deleteUtilisateur } = require('../controllers/utilisateur.controllers');
router.delete('/delete/:id', deleteUtilisateur);
//route pour lister tous les utilisateurs
const { listerUtilisateurs } = require('../controllers/utilisateur.controllers');
router.get('/lister', listerUtilisateurs);
//route pour rechercher un utilisateur par email
const { rechercherUtilisateurParEmail } = require('../controllers/utilisateur.controllers');
router.get('/rechercher/:email', rechercherUtilisateurParEmail);
//route pour authentifier un utilisateur
const { authentifierUtilisateur } = require('../controllers/utilisateur.controllers');
router.post('/authentifier', authentifierUtilisateur);
//route pour changer le mot de passe d'un utilisateur
const { changerMotDePasse } = require('../controllers/utilisateur.controllers');
router.post('/changer-mot-de-passe', changerMotDePasse);
//route pour récupérer les informations d'un utilisateur connecté
const { getUtilisateurConnecte } = require('../controllers/utilisateur.controllers');
router.get('/connecte', getUtilisateurConnecte);

module.exports = router;