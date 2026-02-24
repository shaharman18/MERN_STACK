const products = [
    { id: 1, name: "iPhone 15", price: 79999, category: "Electronics", inStock: true },
    { id: 2, name: "Samsung TV", price: 45000, category: "Electronics", inStock: true },
    { id: 3, name: "Nike Shoes", price: 5999, category: "Fashion", inStock: false },
    { id: 4, name: "MacBook Air", price: 99999, category: "Electronics", inStock: true },
    { id: 5, name: "T-Shirt", price: 799, category: "Fashion", inStock: true },
    { id: 6, name: "Headphones", price: 2499, category: "Electronics", inStock: true },
    { id: 7, name: "Jeans", price: 1599, category: "Fashion", inStock: false },
    { id: 8, name: "Watch", price: 15999, category: "Accessories", inStock: true }
];

const productNames = products.map((p) => p.name);
console.log("Product Names:", productNames);

const discountedPrices = products.map((p) => ({
    name: p.name,
    originalPrice: p.price,
    discountedPrice: Math.round(p.price * 0.9)
}));
console.log("10% Discounted Prices:", discountedPrices);

const inStockProducts = products.filter((p) => p.inStock);
console.log("In Stock:", inStockProducts);

const electronics = products.filter((p) => p.category === "Electronics");
console.log("Electronics:", electronics);

const affordableProducts = products.filter((p) => p.price < 10000);
console.log("Under 10000:", affordableProducts);

const totalValue = products.reduce((sum, p) => sum + p.price, 0);
console.log("Total Value:", totalValue);

const avgPrice = totalValue / products.length;
console.log("Average Price:", Math.round(avgPrice));

const mostExpensive = products.reduce((max, p) => (p.price > max.price ? p : max));
console.log("Most Expensive:", mostExpensive.name, mostExpensive.price);

const cheapest = products.reduce((min, p) => (p.price < min.price ? p : min));
console.log("Cheapest:", cheapest.name, cheapest.price);

const categoryCount = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
}, {});
console.log("Category Count:", categoryCount);

const inStockElectronics = products
    .filter((p) => p.category === "Electronics" && p.inStock)
    .map((p) => p.name);
console.log("In Stock Electronics:", inStockElectronics);

const totalElectronicsValue = products
    .filter((p) => p.category === "Electronics")
    .reduce((sum, p) => sum + p.price, 0);
console.log("Total Electronics Value:", totalElectronicsValue);

const sortedByPrice = [...products].sort((a, b) => a.price - b.price);
console.log("Sorted by Price (Low to High):", sortedByPrice.map((p) => `${p.name}: ₹${p.price}`));

const hasExpensiveItem = products.some((p) => p.price > 50000);
console.log("Has item above 50000:", hasExpensiveItem);

const allInStock = products.every((p) => p.inStock);
console.log("All in stock:", allInStock);

const foundProduct = products.find((p) => p.name === "MacBook Air");
console.log("Found:", foundProduct);

const index = products.findIndex((p) => p.price > 90000);
console.log("Index of first product above 90000:", index);
