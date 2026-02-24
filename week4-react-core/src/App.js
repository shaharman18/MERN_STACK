import React, { useState } from "react";
import Counter from "./components/Counter";
import ProductList from "./components/ProductList";
import "./App.css";

function App() {
    const [activeTab, setActiveTab] = useState("counter");

    return (
        <div className="App">
            <header className="app-header">
                <h1>React Week 4 Practice</h1>
                <nav className="tab-nav">
                    <button
                        className={activeTab === "counter" ? "tab active" : "tab"}
                        onClick={() => setActiveTab("counter")}
                    >
                        Counter App
                    </button>
                    <button
                        className={activeTab === "products" ? "tab active" : "tab"}
                        onClick={() => setActiveTab("products")}
                    >
                        Product Listing
                    </button>
                </nav>
            </header>
            <main className="app-main">
                {activeTab === "counter" && <Counter />}
                {activeTab === "products" && <ProductList />}
            </main>
        </div>
    );
}

export default App;
