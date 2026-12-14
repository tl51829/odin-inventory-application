// db/queries.js
const pool = require("./pool");

async function getAllTypes() {
    const { rows } = await pool.query("SELECT * FROM types");
    return rows;
}

async function getType(type) {
    const { rows } = await pool.query("SELECT * FROM types WHERE type = $1", [type]);
    return rows[0];
}

async function updateType(type, { imageUrl }) {
    await pool.query("UPDATE types SET image_url = $1 WHERE type = $2", [imageUrl, type]);
}

async function getPokemonsWithType(type) {
    const { rows } = await pool.query("SELECT * FROM pokemons WHERE type = $1", [type]);
    return rows;
}

async function insertNewType({ type, imageUrl }) {
    await pool.query("INSERT INTO types (type, image_url) VALUES ($1, $2)", [type, imageUrl]);
}

async function deleteType({ type }) {
    await pool.query("DELETE FROM types WHERE type = $1", [type]);
}

async function getPokemon(id) {
    const { rows } = await pool.query("SELECT * FROM pokemons WHERE id = $1", [id]);
    return rows[0];
}

async function updatePokemon(id, { pokemon, type, quantity, imageUrl }) {
    await pool.query("UPDATE pokemons SET pokemon = $1, type = $2, quantity = $3, image_url = $4 WHERE id = $5", [pokemon, type, quantity, imageUrl, id]);
}

async function insertNewPokemon({ pokemon, type, quantity, imageUrl }) {
    await pool.query("INSERT INTO pokemons (pokemon, type, quantity, image_url) VALUES ($1, $2, $3, $4)", [pokemon, type, quantity, imageUrl]);
}

async function deletePokemon({ id }) {
    await pool.query("DELETE FROM pokemons WHERE id = $1", [id]);
}

module.exports = {
    getAllTypes,
    getType,
    updateType,
    getPokemonsWithType,
    insertNewType,
    deleteType,
    getPokemon,
    updatePokemon,
    insertNewPokemon,
    deletePokemon
};