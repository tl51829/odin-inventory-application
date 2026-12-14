// controllers/typeController.js
const db = require("../db/queries");

async function showEditTypeFormGet(req, res) {
    const typeName = req.params.id;
    const type = await db.getType(typeName);
    res.render("editTypeForm", { type });
}

async function editTypePost(req, res) {
    const type = req.params.id;
    await db.updateType(type, req.body);
    res.redirect("/");
}

async function showPokemonsGet(req, res) {
    const type = req.params.id;
    const pokemons = await db.getPokemonsWithType(type);
    res.render("pokemons", { type, pokemons });
}

function showNewTypeFormGet(req, res) {
    res.render("insertTypeForm");
}

async function addNewTypePost(req, res) {
    await db.insertNewType(req.body);
    res.redirect("/");
}

async function deleteTypePost(req, res) {
    await db.deleteType(req.params.id);
    res.redirect("/");
}

module.exports = {
    showEditTypeFormGet,
    editTypePost,
    showPokemonsGet,
    showNewTypeFormGet,
    addNewTypePost,
    deleteTypePost
};