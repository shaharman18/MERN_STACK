let products = [
    { id: 1, name: "Laptop", price: 75000, category: "Electronics", stock: 10 },
    { id: 2, name: "Mouse", price: 1200, category: "Electronics", stock: 50 },
    { id: 3, name: "Desk Chair", price: 8500, category: "Furniture", stock: 15 },
    { id: 4, name: "Notebook", price: 150, category: "Stationery", stock: 200 }
];

let nextId = 5;

const getAllProducts = (req, res) => {
    res.status(200).json({
        success: true,
        count: products.length,
        data: products
    });
};

const getProductById = (req, res) => {
    const id = parseInt(req.params.id);
    const product = products.find((p) => p.id === id);
    if (!product) {
        return res.status(404).json({ success: false, message: "Product not found" });
    }
    res.status(200).json({ success: true, data: product });
};

const createProduct = (req, res) => {
    const { name, price, category, stock } = req.body;
    if (!name || !price || !category) {
        return res.status(400).json({
            success: false,
            message: "Name, price, and category are required"
        });
    }
    const newProduct = {
        id: nextId++,
        name,
        price: Number(price),
        category,
        stock: stock !== undefined ? Number(stock) : 0
    };
    products.push(newProduct);
    res.status(201).json({ success: true, data: newProduct });
};

const updateProduct = (req, res) => {
    const id = parseInt(req.params.id);
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) {
        return res.status(404).json({ success: false, message: "Product not found" });
    }
    const { name, price, category, stock } = req.body;
    products[index] = {
        ...products[index],
        name: name || products[index].name,
        price: price !== undefined ? Number(price) : products[index].price,
        category: category || products[index].category,
        stock: stock !== undefined ? Number(stock) : products[index].stock
    };
    res.status(200).json({ success: true, data: products[index] });
};

const deleteProduct = (req, res) => {
    const id = parseInt(req.params.id);
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) {
        return res.status(404).json({ success: false, message: "Product not found" });
    }
    const deleted = products.splice(index, 1)[0];
    res.status(200).json({
        success: true,
        message: "Product deleted successfully",
        data: deleted
    });
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};
