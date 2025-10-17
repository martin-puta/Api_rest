const mongoose = require("mongoose");

const postSchema = mongoose.Schema({
    message: {
        type: String,
        required: true,
    },
    author: {
        type: String,
        required: true,
    },
    likers: {
        type: [String], // Tableau d'IDs (ici des Strings) pour les likes
        default: [],
    },
},
{
    timestamps: true, // Ajoute automatiquement les champs createdAt et updatedAt
});

module.exports = mongoose.model('Post', postSchema); // 'Post' est le nom de la collection qui sera créée (posts)