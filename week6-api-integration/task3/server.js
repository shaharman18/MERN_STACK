const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const productRoutes = require("./routes/productRoutes");
const logger = require("./middleware/logger");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
    res.json({
        message: "Week 8 - Express.js REST API is running",
        endpoints: {
            getAllProducts: "GET    /api/products",
            getProduct: "GET    /api/products/:id",
            createProduct: "POST   /api/products",
            updateProduct: "PUT    /api/products/:id",
            deleteProduct: "DELETE /api/products/:id"
        }
    });
});

app.use("/api/products", productRoutes);

app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
