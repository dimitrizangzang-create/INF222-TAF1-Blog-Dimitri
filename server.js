const express = require('express');
const bodyParser = require('body-parser');
const articleRoutes = require('./routes/articles');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware pour lire le JSON dans les requêtes
app.use(bodyParser.json());

// Utilisation des routes pour les articles
app.use('/api/articles', articleRoutes);

// Route de base pour vérifier que le serveur tourne
app.get('/', (req, res) => {
    res.send('API Blog INF222 en ligne !');
});

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});