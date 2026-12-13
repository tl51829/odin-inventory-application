// controllers/typeController.js
const db = require("../db/queries");

function showPokemonsGet(req, res) {
    console.log("Show all pokemon");
}

function showNewTypeFormGet(req, res) {
    console.log("Show add new type form");
}

function addNewTypePost(req, res) {
    console.log("Add new type");
}

module.exports = {
    showPokemonsGet,
    showNewTypeFormGet,
    addNewTypePost
};