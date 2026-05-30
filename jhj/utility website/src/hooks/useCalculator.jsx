import { useState } from "react";

function useCalculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  const calculate = (operator) => {
    const a = Number(num1);
    const b = Number(num2);

    if (operator === "+") {
      setResult(a + b);
    } else if (operator === "-") {
      setResult(a - b);
    } else if (operator === "*") {
      setResult(a * b);
    } else if (operator === "/") {
      if (b === 0) {
        setResult("0으로 나눌 수 없습니다");
      } else {
        setResult(a / b);
      }
    }
  };

  return {
    num1,
    num2,
    result,
    setNum1,
    setNum2,
    calculate,
  };
}

export default useCalculator;