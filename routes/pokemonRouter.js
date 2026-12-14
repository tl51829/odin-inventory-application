// routes/pokemonRouter.js
const pokemonController = require("../controllers/pokemonController");
const { Router } = require("express");
const pokemonRouter = Router();

pokemonRouter.post("/delete/:id", pokemonController.deletePokemonPost)
pokemonRouter.get("/:id", pokemonController.showEditPokemonFormGet);
pokemonRouter.post("/:id", pokemonController.editPokemonPost);
pokemonRouter.get("/", pokemonController.showNewPokemonFormGet);
pokemonRouter.post("/", pokemonController.addNewPokemonPost);

module.exports = pokemonRouter;