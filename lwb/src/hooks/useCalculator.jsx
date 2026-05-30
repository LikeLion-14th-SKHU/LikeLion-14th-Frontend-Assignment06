import { useState } from "react";

export function useCalculator() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [result, setResult] = useState(null);

  const calculate = (op) => {
    const x = parseFloat(a);
    const y = parseFloat(b);

    if (isNaN(x) || isNaN(y)) {
      setResult("올바른 값을 입력하세요");
      return;
    }

    if (op === "÷" && y === 0) {
      setResult("0으로 나눌 수 없습니다");
      return;
    }

    const ops = {
      "+": x + y,
      "-": x - y,
      "×": x * y,
      "÷": x / y,
    };

    setResult(ops[op]);
  };

  return { a, setA, b, setB, result, calculate };
}
