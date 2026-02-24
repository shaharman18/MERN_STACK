import React, { useState } from "react";
import "./Counter.css";

function Counter() {
    const [count, setCount] = useState(0);
    const [step, setStep] = useState(1);

    const increment = () => setCount(count + step);
    const decrement = () => setCount(count - step);
    const reset = () => {
        setCount(0);
        setStep(1);
    };

    let counterColor = "#333";
    if (count > 0) counterColor = "#2ecc71";
    if (count < 0) counterColor = "#e74c3c";

    return (
        <div className="counter-container">
            <h2>Counter Application</h2>
            <div className="counter-display" style={{ color: counterColor }}>
                {count}
            </div>
            <div className="step-control">
                <label>Step Size:</label>
                <input
                    type="number"
                    value={step}
                    min="1"
                    onChange={(e) => setStep(Number(e.target.value))}
                />
            </div>
            <div className="counter-buttons">
                <button className="btn btn-decrement" onClick={decrement}>
                    - Decrease
                </button>
                <button className="btn btn-reset" onClick={reset}>
                    Reset
                </button>
                <button className="btn btn-increment" onClick={increment}>
                    + Increase
                </button>
            </div>
            <div className="counter-info">
                <p>Count is {count === 0 ? "zero" : count > 0 ? "positive" : "negative"}</p>
                <p>{count % 2 === 0 ? "Even" : "Odd"} number</p>
            </div>
        </div>
    );
}

export default Counter;
