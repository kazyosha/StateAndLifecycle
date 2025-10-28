import { useState } from "react";

export default function Calculator() {

  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);


  const handleAdd = () => {
    setResult(parseInt(num1) + parseInt(num2));
  };

  const handleSubtract = () => {
    setResult(parseInt(num1) - parseInt(num2));
  };

  const handleMultiply = () => {
    setResult(parseInt(num1) * parseInt(num2));
  };

  const handleDivide = () => {
    if (parseInt(num2) === 0) {
      setResult("Không thể chia cho 0!");
    } else {
      setResult(parseInt(num1) / parseInt(num2));
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2> Máy tính React</h2>

      <input
        type="text"
        placeholder="Số thứ nhất"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />
      &nbsp;
      <input
        type="text"
        placeholder="Số thứ hai"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <div style={{ marginTop: "20px" }}>
        <button onClick={handleAdd}>+</button>
        <button onClick={handleSubtract}>-</button>
        <button onClick={handleMultiply}>x</button>
        <button onClick={handleDivide}>/</button>
      </div>

      {result !== null && (
        <h3 style={{ marginTop: "20px" }}>Kết quả: {result}</h3>
      )}
    </div>
  );
}