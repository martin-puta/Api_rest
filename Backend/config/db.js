const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        // Option pour ne pas avoir de "warning" sur les requêtes futures
        mongoose.set("strictQuery", false);
        
        // Connexion à l'URI spécifiée dans les variables d'environnement
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Mongo connecté ! ✅");
        
    } catch (err) {
        console.error(err);
        // Arrêt du processus en cas d'erreur de connexion
        process.exit(1); 
    }
};

module.exports = connectDB;