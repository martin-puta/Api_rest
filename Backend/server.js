const express = require("express");
const connectDB = require("./config/db");
const dotenv = require("dotenv").config();
const port = 5000;

// Connexion à la DB (Appel de la fonction)
connectDB(); 

const app = express();

// Middleware qui permet de traiter les données de la Request (body-parser)
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routes
app.use("/post", require("./routes/post.routes")); // Le chemin est souvent en minuscule : './routes/post.routes'

// Démarrage du serveur
app.listen(port, () =>
  console.log("Le serveur est démarré au port " + port)
);