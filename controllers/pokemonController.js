// controllers/pokemonController.js
const db = require("../db/queries");
const { body, validationResult, matchedData } = require("express-validator");

const validatePokemon = [
  body("pokemon").trim()
    .isAlpha().withMessage("Pokemon name must be in letters."),
  body("type").trim()
    .isAlpha().withMessage("Type must be in letters.")
    .isLength({ min: 1, max: 10 }).withMessage("Type must have at least 1 letter and at most 10 letters"),
  body("imageUrl").trim()
    .optional({ checkFalsy: true })
    .isURL({ require_protocol: true }).withMessage('Image URL must be a valid URL.'),
  body("quantity")
    .isInt({ min: 1 }).withMessage("There must be at least one of this Pokemon.")
];

async function showEditPokemonFormGet(req, res) {
    const pokemon = await db.getPokemon(req.params.id)
    const types = await db.getAllTypes();
    res.render("editPokemonForm", { pokemon, types });
}

const editPokemonPost = [
    validatePokemon,
    async (req, res) => {
        const errors = validationResult(req);
        const pokemon = await db.getPokemon(req.params.id)
        const types = await db.getAllTypes();
        if (!errors.isEmpty()) {
            return res.status(400).render("editPokemonForm", { pokemon, types, errors: errors.array() });
        }
        // const pokemon = matchedData(req);
        const updatedPokemon = matchedData(req);
        await db.updatePokemon(req.params.id, updatedPokemon);
        res.redirect("/");
    }
];

async function showNewPokemonFormGet(req, res) {
    const types = await db.getAllTypes();
    const currentType = req.query.type;
    res.render("insertPokemonForm", { types, currentType });
}

const addNewPokemonPost = [
    validatePokemon,
    async (req, res) => {
        const errors = validationResult(req);
        const types = await db.getAllTypes();
        const currentType = req.query.type;
        if (!errors.isEmpty()) {
            return res.status(400).render("insertPokemonForm", { types, currentType, errors: errors.array() });
        }
        const pokemonData = matchedData(req);
        await db.insertNewPokemon(pokemonData);
        res.redirect(`/type/${req.body.type}`);
    }
];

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