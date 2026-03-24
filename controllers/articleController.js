const db = require('../models/database');

exports.createArticle = (req, res) => {
    const { titre, contenu, auteur, date, categorie, tags } = req.body;
    
    // Validation des entrées [cite: 101]
    if (!titre || !auteur) {
        return res.status(400).json({ error: "Le titre et l'auteur sont obligatoires" });
    }

    const sql = `INSERT INTO articles (titre, contenu, auteur, date, categorie, tags) VALUES (?, ?, ?, ?, ?, ?)`;
    const params = [titre, contenu, auteur, date, categorie, tags];

    db.run(sql, params, function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ 
            message: "Article créé avec succès", 
            id: this.lastID 
        }); // Code 201 pour création réussie [cite: 102]
    });
};