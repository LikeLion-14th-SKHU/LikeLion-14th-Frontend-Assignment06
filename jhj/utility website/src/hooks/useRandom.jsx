import { useState } from "react";

function useRandom() {
  const quotes = [
    "떡볶이",
    "규카츠",
    "소바",
    "요아정",
    "마파두부",
    "치킨",
    "피자",
    "탕수육",
    "짜장면",
    "샤브샤브",
    "카츠",
    "파스타",
    "냉면",
    "삼겹살",
    "라면",
    "곱창",
    "햄버거",
    "티모의 버섯볶음",
    "팽도리가 물어온 물고기"
   
  ];

  const [quote, setQuote] = useState(quotes[0]);

  const changeQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  return { quote, changeQuote };
}

export default useRandom;