import { useState } from "react";

export function useBmi() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState(null);

  function calculate() {
    const h = parseFloat(height);
    const w = parseFloat(weight);

    if (!h || !w || h <= 0 || w <= 0) {
      setResult({ error: "올바른 값을 입력해주세요." });
      return;
    }

    const score = h - w;
    let label;

    if (score >= 110) label = "말랏어요";
    else if (score >= 100) label = "평균이여요";
    else label = "ㅎㅎ";

    setResult({ score, label });
  }

  return { height, setHeight, weight, setWeight, result, calculate };
}
