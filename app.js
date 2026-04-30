const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Static files (CSS, JS, images)
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "view", "home.html"));
});

app.get("/products", (req, res) => {
    res.sendFile(path.join(__dirname, "view", "products.html"));
});

app.get("/products/:id", (req, res) => {
    res.sendFile(path.join(__dirname, "view", "productDetails.html"));
});

// Server start
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});