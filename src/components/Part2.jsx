// src/components/Part2.jsx
import { useState } from "react";

export default function Part2() {
  const [heading, setHeading] = useState("Welcome to my website");

  const handleClick = () => {
    setHeading("JavaScript is controlling this page!");
  };

  return (
    <div>
      <h2>{heading}</h2>
      <button onClick={handleClick}>Click Me</button>
    </div>
  );
}