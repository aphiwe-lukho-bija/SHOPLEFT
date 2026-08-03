const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

// Products

app.get("/products", (req, res) => {
    res.json({ message: "This is the GET product path." });
});

app.post("/products", (req, res) => {
    res.json({ message: "This is the POST product path and a product was added." });
});

app.put("/products", (req, res) => {
    res.json({ message: "This is the PUT product path and the product details were updated." });
});

app.patch("/products", (req, res) => {
    res.json({ message: "This is the PATCH product path and part of the product was updated." });
});

app.delete("/products", (req, res) => {
    res.json({ message: "This is the DELETE product path and the product was deleted." });
});


// Users

app.get("/users", (req, res) => {
    res.json({ message: "This is the GET user path." });
});

app.post("/users", (req, res) => {
    res.json({ message: "This is the POST user path and a user was added." });
});

app.put("/users", (req, res) => {
    res.json({ message: "This is the PUT user path and the user details were updated." });
});

app.patch("/users", (req, res) => {
    res.json({ message: "This is the PATCH user path and part of the user details were updated." });
});

app.delete("/users", (req, res) => {
    res.json({ message: "This is the DELETE user path and the user was deleted." });
});

// Starting the server

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});