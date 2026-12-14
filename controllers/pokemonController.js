// controllers/pokemonController.js
const db = require("../db/queries");

async function showEditPokemonFormGet(req, res) {
    const pokemon = await db.getPokemon(req.params.id)
    const types = await db.getAllTypes();
    res.render("editPokemonForm", { pokemon, types });
}

async function editPokemonPost(req, res) {
    await db.updatePokemon(req.params.id, req.body);
    res.redirect("/");
}

async function showNewPokemonFormGet(req, res) {
    const types = await db.getAllTypes();
    const currentType = req.query.type;
    res.render("insertPokemonForm", { types, currentType });
}

async function addNewPokemonPost(req, res) {
    await db.insertNewPokemon(req.body);
    res.redirect(`/type/${req.body.type}`);
}

async function deletePokemonPost(req, res) {
    await db.deletePokemon(req.params.id);
    res.redirect("/");
}

module.exports = {
    showEditPokemonFormGet,
    editPokemonPost,
    showNewPokemonFormGet,
    addNewPokemonPost,
    deletePokemonPost
};