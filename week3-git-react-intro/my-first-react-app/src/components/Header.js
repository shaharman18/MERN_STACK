import React from "react";
import "./Header.css";

function Header({ title }) {
    return (
        <header className="header">
            <h1>{title}</h1>
            <p>Learning React - JSX & Components</p>
        </header>
    );
}

export default Header;
