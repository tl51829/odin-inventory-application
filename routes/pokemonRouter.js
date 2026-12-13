// routes/pokemonRouter.js
const pokemonController = require("../controllers/pokemonController");
const { Router } = require("express");
const pokemonRouter = Router();

pokemonRouter.get("/:id", pokemonController.showPokemonGet);
pokemonRouter.get("/", pokemonController.showNewPokemonFormGet);
pokemonRouter.post("/", pokemonController.addNewPokemonPost);

module.exports = pokemonRouter;