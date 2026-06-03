const express = require('express');
const router = express.Router();
const { initierAchat } = require('../controllers/transaction.controller');

//route pour initier l'achat
router.post('/initier', initierAchat);

module.exports = router;