// index.js
const path = require("node:path");
const express = require("express");
const app = express();
const typeRouter = require("./routes/typeRouter");
const pokemonRouter = require("./routes/pokemonRouter");
const indexRouter = require("./routes/indexRouter");

const PORT = process.env.PORT || 3000;

// EJS
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// To process form data
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/type", typeRouter);
app.use("/pokemon", pokemonRouter);
app.use("/", indexRouter);

// Error handling
app.use((error, req, res, next) => {
    console.log(`Error: ${error}`);
    res.status(error.statusCode || 500).send(error.message);
})

// Start server
app.listen(PORT, error => {
    if (error) throw error;
    console.log(`Express app on port ${PORT}`);
});