import React, { useState } from "react";
import "./App.css";

function App() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState("");

  const handleChange = (e) => {
    setNumber(e.target.value);
  };

  const checkArmstrong = () => {
    if (number === "") {
      setResult("⚠️ Please enter a number");
      return;
    }

    let num = parseInt(number);
    let sum = 0;
    let temp = num;
    let digits = number.length;

    while (temp > 0) {
      let digit = temp % 10;
      sum += Math.pow(digit, digits);
      temp = Math.floor(temp / 10);
    }

    if (sum === num) {
      setResult(`${num} ✅ is an Armstrong Number!`);
    } else {
      setResult(`${num} ❌ is not an Armstrong Number.`);
    }
  };

  return (
    <div className="main-container">
      <div className="neon-card">
        {/* Floating Particles */}
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>

        {/* Heading */}
        <h1 className="neon-title">Armstrong Checker</h1>

        {/* Input Field */}
        <input
          type="number"
          placeholder="Enter any number"
          value={number}
          onChange={handleChange}
          className="neon-input"
        />

        {/* Button */}
        <button className="neon-button" onClick={checkArmstrong}>
          Check Now
        </button>

        {/* Result */}
        {result && <p className="neon-result">{result}</p>}
      </div>
    </div>
  );
}

export default App;


