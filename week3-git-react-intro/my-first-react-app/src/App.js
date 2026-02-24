import React from "react";
import Header from "./components/Header";
import Greeting from "./components/Greeting";
import UserCard from "./components/UserCard";
import "./App.css";

function App() {
    const users = [
        { name: "Shahid", age: 21, role: "Full Stack Developer" },
        { name: "Rahul", age: 23, role: "Frontend Developer" },
        { name: "Priya", age: 22, role: "Backend Developer" }
    ];

    return (
        <div className="App">
            <Header title="My First React App" />
            <main className="main-content">
                <Greeting name="Shahid" />
                <h2 className="section-title">Team Members</h2>
                <div className="cards-container">
                    {users.map((user, index) => (
                        <UserCard
                            key={index}
                            name={user.name}
                            age={user.age}
                            role={user.role}
                        />
                    ))}
                </div>
            </main>
        </div>
    );
}

export default App;
