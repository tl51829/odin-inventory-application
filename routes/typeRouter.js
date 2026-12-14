// routes/typeRouter.js
const typeController = require("../controllers/typeController");
const { Router } = require("express");
const typeRouter = Router();

typeRouter.get("/edit/:id", typeController.showEditTypeFormGet);
typeRouter.post("/edit/:id", typeController.editTypePost);
typeRouter.post("/delete/:id", typeController.deleteTypePost);
typeRouter.get("/:id", typeController.showPokemonsGet);
typeRouter.get("/", typeController.showNewTypeFormGet);
typeRouter.post("/", typeController.addNewTypePost);

module.exports = typeRouter;