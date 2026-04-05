// src/components/Part3.jsx
import { useState } from "react";

export default function Part3() {
  const [message, setMessage] = useState("");

  return (
    <div>
      <button onClick={() => setMessage("You clicked the button!")}>
        Click Me
      </button>
      <p>{message}</p>
    </div>
  );
}