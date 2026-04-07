const express = require("express");
const path = require("path");

const app = express();
const PORT = 5000;

// Configuración de EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

// ===============================
// API FAKE
// ===============================
const products = [
    { id: 1, name: "Laptop", price: 1200, inStock: true },
    { id: 2, name: "Smartphone", price: 800, inStock: false },
    { id: 3, name: "Mouse", price: 25, inStock: false },
    { id: 4, name: "Keyboard", price: 45, inStock: true },
    { id: 5, name: "Monitor", price: 300, inStock: true },
    { id: 6, name: "Headphones", price: 150, inStock: false },
    { id: 7, name: "Webcam", price: 70, inStock: true },
    { id: 8, name: "Printer", price: 200, inStock: false },
    { id: 9, name: "External Hard Drive", price: 100, inStock: true },
    { id: 10, name: "USB Flash Drive", price: 20, inStock: true }
];

app.get("/api/product", (req, res) => {
    res.json(products);
});

// ===============================
// VISTA PRINCIPAL
// ===============================
app.get("/", async (req, res) => {
    try {
        // Simulación de consumo de API interna
        const data = products;

        res.render("index", { products: data });
    } catch (error) {
        console.error("Error cargando productos:", error);
        res.status(500).send("Error interno del servidor");
    }
});

// ===============================
// SERVIDOR
// ===============================
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});