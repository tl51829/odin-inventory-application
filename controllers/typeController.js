// controllers/typeController.js
const db = require("../db/queries");
const { body, validationResult, matchedData } = require("express-validator");

const validateType = [
    body("type").trim()
        .isAlpha().withMessage("Type must only contain letters.")
        .isLength({ min: 1, max: 10 }).withMessage("Type must have at least 1 letter and at most 10 letters"),
    body("imageUrl").trim()
        .optional({ checkFalsy: true })
        .isURL({ require_protocol: true }).withMessage('Image URL must be a valid URL.')
];

async function showEditTypeFormGet(req, res) {
    const typeName = req.params.id;
    const type = await db.getType(typeName);
    res.render("editTypeForm", { type });
}

const editTypePost = [
    [validateType[1]],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).render("editTypeForm", { errors: errors.array() });
        }
        const type = req.params.id;
        await db.updateType(type, matchedData(req));
        res.redirect("/");
    }
];

async function showPokemonsGet(req, res) {
    const type = req.params.id;
    const pokemons = await db.getPokemonsWithType(type);
    res.render("pokemons", { type, pokemons });
}

function showNewTypeFormGet(req, res) {
    res.render("insertTypeForm");
}

const addNewTypePost = [
    validateType,
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).render("insertTypeForm", { errors: errors.array() });
        }
        const newType = matchedData(req);
        await db.insertNewType(newType);
        res.redirect("/");
    }
];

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