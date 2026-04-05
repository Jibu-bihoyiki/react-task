// src/components/Part4.jsx
import { useState } from "react";

export default function Part4() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [results, setResults] = useState({});

  const calculate = () => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    setResults({
      addition: n1 + n2,
      subtraction: n1 - n2,
      multiplication: n1 * n2,
      division: n2 !== 0 ? n1 / n2 : "Cannot divide by 0",
    });
  };

  return (
    <div>
      <h2>Simple Calculator</h2>
      <input
        type="number"
        placeholder="Number 1"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />
      <input
        type="number"
        placeholder="Number 2"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />
      <button onClick={calculate}>Calculate</button>

      {results.addition !== undefined && (
        <div>
          <p>Addition = {results.addition}</p>
          <p>Subtraction = {results.subtraction}</p>
          <p>Multiplication = {results.multiplication}</p>
          <p>Division = {results.division}</p>
        </div>
      )}
    </div>
  );
}