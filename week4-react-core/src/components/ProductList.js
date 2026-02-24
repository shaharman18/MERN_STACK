import React, { useState } from "react";
import ProductCard from "./ProductCard";
import "./ProductList.css";

const productsData = [
    {
        id: 1,
        name: "iPhone 15 Pro",
        price: 134900,
        category: "Mobiles",
        image: "📱",
        rating: 4.8,
        inStock: true
    },
    {
        id: 2,
        name: "MacBook Air M2",
        price: 114900,
        category: "Laptops",
        image: "💻",
        rating: 4.9,
        inStock: true
    },
    {
        id: 3,
        name: "Sony WH-1000XM5",
        price: 24990,
        category: "Audio",
        image: "🎧",
        rating: 4.7,
        inStock: true
    },
    {
        id: 4,
        name: "Samsung Galaxy S24",
        price: 79999,
        category: "Mobiles",
        image: "📱",
        rating: 4.6,
        inStock: false
    },
    {
        id: 5,
        name: "iPad Air",
        price: 59900,
        category: "Tablets",
        image: "📲",
        rating: 4.7,
        inStock: true
    },
    {
        id: 6,
        name: "Dell XPS 15",
        price: 139990,
        category: "Laptops",
        image: "💻",
        rating: 4.5,
        inStock: true
    },
    {
        id: 7,
        name: "AirPods Pro 2",
        price: 24900,
        category: "Audio",
        image: "🎵",
        rating: 4.8,
        inStock: true
    },
    {
        id: 8,
        name: "OnePlus 12",
        price: 64999,
        category: "Mobiles",
        image: "📱",
        rating: 4.4,
        inStock: false
    }
];

function ProductList() {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [showInStockOnly, setShowInStockOnly] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");

    const categories = ["All", ...new Set(productsData.map((p) => p.category))];

    let filtered = productsData;

    if (selectedCategory !== "All") {
        filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    if (showInStockOnly) {
        filtered = filtered.filter((p) => p.inStock);
    }

    if (searchTerm) {
        filtered = filtered.filter((p) =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    return (
        <div className="product-list">
            <h2>Product Listing</h2>

            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="filters">
                <div className="category-filters">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            className={selectedCategory === cat ? "filter-btn active" : "filter-btn"}
                            onClick={() => setSelectedCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
                <label className="stock-filter">
                    <input
                        type="checkbox"
                        checked={showInStockOnly}
                        onChange={(e) => setShowInStockOnly(e.target.checked)}
                    />
                    In Stock Only
                </label>
            </div>

            <div className="products-count">
                Showing {filtered.length} of {productsData.length} products
            </div>

            {filtered.length === 0 ? (
                <div className="no-results">No products found</div>
            ) : (
                <div className="products-grid">
                    {filtered.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default ProductList;
