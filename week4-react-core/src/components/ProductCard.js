import React from "react";
import "./ProductCard.css";

function ProductCard({ product }) {
    const formatPrice = (price) => {
        return "₹" + price.toLocaleString("en-IN");
    };

    return (
        <div className={`product-card ${!product.inStock ? "out-of-stock" : ""}`}>
            <div className="product-image">{product.image}</div>
            <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3 className="product-name">{product.name}</h3>
                <div className="product-rating">
                    {"⭐".repeat(Math.floor(product.rating))} {product.rating}
                </div>
                <div className="product-price">{formatPrice(product.price)}</div>
                <div className={`stock-status ${product.inStock ? "in-stock" : "no-stock"}`}>
                    {product.inStock ? "In Stock" : "Out of Stock"}
                </div>
            </div>
        </div>
    );
}

export default ProductCard;
