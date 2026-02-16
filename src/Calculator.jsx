import { useState } from "react";

const Calculator = () => {

  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);

  const add = () => {
    setResult(Number(num1) + Number(num2));
  };

  const subtract = () => {
    setResult(Number(num1) - Number(num2));
  };

  const multiply = () => {
    setResult(Number(num1) * Number(num2));
  };

  const divide = () => {
    if (num2 !== "0") {
      setResult(Number(num1) / Number(num2));
    } else {
      setResult("Cannot divide by 0");
    }
  };

  const clear = () => {
    setNum1("");
    setNum2("");
    setResult(null);
  };

  return (
    <div>
      <h2>Calculator App</h2>

      <input
        type="number"
        placeholder="Enter first number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter second number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <br /><br />

      <button onClick={add}>+</button>
      <button onClick={subtract}>-</button>
      <button onClick={multiply}>*</button>
      <button onClick={divide}>/</button>
      <button onClick={clear}>Clear</button>

      <h3>Result: {result}</h3>
    </div>
  );
};

export default Calculator;
