const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.json({ message: "CloudCart API is running 🚀" });
});

app.get("/products", (req, res) => {
    res.json([
        { id: 1, name: "Laptop", price: 70000 },
        { id: 2, name: "Phone", price: 25000 },
        { id: 3, name: "Headphones", price: 2000 }
    ]);
});

app.listen(3000, () => console.log("Server running on port 3000"));
