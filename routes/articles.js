const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articleController');

// Route pour créer un article (POST /api/articles)
router.post('/', articleController.createArticle);

// Note : On ajoutera les autres routes (GET, PUT, DELETE) ici plus tard
module.exports = router;