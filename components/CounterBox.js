"use client";
import { useState } from "react";

export default function CounterBox() {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <h2>Counter</h2>
      <p>Current count: {count}</p>

      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>

      {count >= 5 && <p className="highlight">You reached 5 or more!</p>}
    </div>
  );
}
