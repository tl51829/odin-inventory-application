// controllers/pokemonController.js
const db = require("../db/queries");

function showPokemonGet(req, res) {
    console.log("Show pokemon");
}

function showNewPokemonFormGet(req, res) {
    console.log("Show add new pokemon form");
}

function addNewPokemonPost(req, res) {
    console.log("Show new pokemon");
}

module.exports = {
    showPokemonGet,
    showNewPokemonFormGet,
    addNewPokemonPost
};