const express = require('express');
const router = express.Router();
const { initierAchat } = require('../controllers/transaction.controller');

//route pour initier l'achat
router.post('/initier', initierAchat);
//route pour finaliser l'achat 
router.post('/finaliser', finaliserAchat);
//route pour consulter les transactions d'un utilisateur
router.get('/mes-transactions/:utilisateurId', consulterTransactions);
//route pour consulter les détails d'une transaction spécifique
router.get('/:transactionId', consulterDetailsTransaction);
//route pour annuler une transaction
router.post('/annuler/:transactionId', annulerTransaction);
//route pour lister toutes les transactions (pour les administrateurs)
router.get('/toutes', listerToutesTransactions);
//route pour rechercher des transactions par statut
router.get('/rechercher', rechercherTransactionsParStatut);
//route pour mettre à jour le statut d'une transaction (ex: de "en cours" à "finalisée")
router.patch('/mettre-a-jour-statut/:transactionId', mettreAJourStatutTransaction);

module.exports = router;