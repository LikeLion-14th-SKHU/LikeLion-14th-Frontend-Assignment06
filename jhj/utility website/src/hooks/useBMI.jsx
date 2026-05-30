import { useState } from "react";

function useBMI() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");

  const bmi =
    height && weight
      ? (Number(weight) / ((Number(height) / 100) * (Number(height) / 100))).toFixed(1)
      : "";

  let result = "";

  if (bmi) {
    if (bmi < 18.5) {
      result = "저체중";
    } else if (bmi < 23) {
      result = "정상";
    } else if (bmi < 25) {
      result = "과체중";
    } else {
      result = "비만...";
    }
  }

  return {
    height,
    weight,
    setHeight,
    setWeight,
    bmi,
    result,
  };
}

export default useBMI;