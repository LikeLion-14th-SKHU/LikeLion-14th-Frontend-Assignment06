import { useState } from "react";

export default function useCalculator() {
  const [calc, setCalc] = useState("");
  const [operCheck, setOperCheck] = useState(true);

  const getNum = (e) => {
    setCalc((prev) => prev + e.target.value);
    setOperCheck(true);
  };

  const getOper = (e) => {
    if (operCheck) {
      setCalc((prev) => prev + e.target.value);
      setOperCheck(false);
    }
  };

  const getResult = () => {
    if (!calc) return;
    let replace_str = calc.replace(/×/gi, "*").replace(/÷/gi, "/");
    if (eval(replace_str) == Infinity) {
      alert("0으로 나눌 수 없습니다.");
      setCalc("");
    } else {
      setCalc(String(eval(replace_str)));
    }
  };

  const delCalc = () => {
    setOperCheck(true);
    setCalc((prev) => prev.slice(0, -1));
  };

  const allClear = () => {
    setOperCheck(true);
    setCalc("");
  };

  return { calc, getNum, getOper, getResult, delCalc, allClear };
}