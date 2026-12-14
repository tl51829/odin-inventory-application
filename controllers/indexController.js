// controllers/indexController.js
const db = require("../db/queries");

async function showTypesGet(req, res) {
    const types = await db.getAllTypes();
    res.render("index", { types });
}

module.exports = {
    showTypesGet
};