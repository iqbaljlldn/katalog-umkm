import { useState } from "react";

export default function ProductCounter() {
  let [quantity, setQuantity] = useState<number>(1);

  function handleIncrement() {
    setQuantity((i) => i + 1);
  }

  function handleDecrement() {
    setQuantity((i) => (i > 1 ? i - 1 : 1));
  }

  function handleReset() {
    setQuantity(1);
  }

  return (
    <div className="counter-box">
      <p>{quantity}</p>
      <div style={{ display: "flex", gap: "8px" }}>
        <button type="button" onClick={handleIncrement}>
          +
        </button>
        <button type="button" onClick={handleDecrement}>
          -
        </button>
        <button type="button" onClick={handleReset}>
          Reset
        </button>
      </div>
    </div>
  );
}
