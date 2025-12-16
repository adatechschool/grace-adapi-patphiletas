import express from "express";
import pool from "./db.js"; 

const app = express();

//RESSOURCES
// - [ ] Créer une route GET pour les ressources
app.get("/resources", async function (req, res) {
const { rows } = await pool.query("SELECT * FROM resources");
res.json(rows);});


// app.get("/", (req, res) => {
//   res.send("Bienvenue sur mon API REST !");
// });

app.listen(3000, () => {
console.log("🚀 Serveur lancé : http://localhost:3000");
});