// routes/typeRouter.js
const typeController = require("../controllers/typeController");
const { Router } = require("express");
const typeRouter = Router();

typeRouter.get("/:id", typeController.showPokemonsGet);
typeRouter.get("/", typeController.showNewTypeFormGet);
typeRouter.post("/", typeController.addNewTypePost);

module.exports = typeRouter;