const PostModel = require('../models/post.model'); 
const mongoose = require('mongoose'); // Nécessaire pour vérifier la validité de l'ID

// --- Fonction pour récupérer tous les posts (GET) ---
module.exports.getPosts = async (req, res) => {
    try {
        const posts = await PostModel.find(); 
        res.status(200).json(posts);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erreur lors de la récupération des posts" });
    }
};

// --- Fonction pour créer un nouveau post (POST) ---
module.exports.setPosts = async (req, res) => {
    if (!req.body.message) {
        return res.status(400).json({ message: "Merci d'ajouter un message" }); 
    }

    try {
        const post = await PostModel.create({
            message: req.body.message,
            author: req.body.author 
        });
        res.status(201).json(post); 
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erreur lors de la création du post" });
    }
};

// --- Fonction pour modifier un post (PUT) ---
module.exports.editPost = async (req, res) => {
    // 1. Vérification de la validité de l'ID Mongoose
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ message: 'ID inconnu : ' + req.params.id });
    }
    
    // 2. Vérification de la présence du message à mettre à jour
    if (!req.body.message) {
        return res.status(400).json({ message: "Merci d'inclure le nouveau message dans le corps de la requête." });
    }

    try {
        // Option pour renvoyer le document mis à jour (new: true)
        const updatedPost = await PostModel.findByIdAndUpdate(
            req.params.id, 
            { message: req.body.message }, // Seul le message est mis à jour
            { new: true, runValidators: true } 
        );

        // Vérifier si le post existe
        if (!updatedPost) {
            return res.status(404).json({ message: 'Post non trouvé : ' + req.params.id });
        }

        res.status(200).json(updatedPost);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erreur lors de la mise à jour du post" });
    }
};

// --- Fonction pour supprimer un post (DELETE) ---
module.exports.deletePost = async (req, res) => {
    // Correction 1 : Vérification de la validité de l'ID Mongoose
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ message: 'ID inconnu : ' + req.params.id });
    }

    try {
        // Correction 2 : Utilisation de findByIdAndDelete pour la suppression directe
        const deletedPost = await PostModel.findByIdAndDelete(req.params.id);

        // Correction 3 : Vérification si le post a été trouvé et supprimé
        if (!deletedPost) {
            return res.status(404).json({ message: 'Post non trouvé : ' + req.params.id });
        }
        
        // Correction 4 : Utilisation du nom de variable correct (req.params.id)
        // Statut 200 OK pour confirmation de la suppression
        res.status(200).json({ message: "Poste supprimé avec succès : ID " + req.params.id });
        
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erreur lors de la suppression du post" });
    }
};

module.exports.likePost = async (req, res) => {
    try {
        const post = await PostModel.findByIdAndUpdate(
            req.params.id,
            { $addToSet: { likers: req.body.userId } },
            { new: true }
        );

        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        res.status(200).json(post);

    } catch (err) {
        // Log the error for debugging purposes (optional but recommended)
        console.error("Error liking post:", err);

        // Send a more informative status code for validation or internal server errors
        res.status(500).json({ message: "An error occurred while liking the post", error: err.message });
    }
};

module.exports.dislikePost = async (req, res) => {
    try {
        const post = await PostModel.findByIdAndUpdate(
            req.params.id,
            { $pull: { likers: req.body.userId } }, // $pull : retire l'ID de l'array
            { new: true }
        );

        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        res.status(200).json(post);

    } catch (err) {
        console.error("Error disliking post:", err);
        res.status(500).json({ message: "An error occurred while disliking the post", error: err.message });
    }
};