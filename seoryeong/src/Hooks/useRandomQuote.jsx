import { useState, useEffect } from "react";

const quotes = [
  "내일은 내일의 태양이 뜬다.",
  "행동은 말보다 더 크게 말한다.",
  "작은 습관이 큰 운명을 만든다.",
  "시간은 우리를 기다려주지 않는다.",
  "시작이 반이다.",
];

export default function useRandomQuote() {
  const [quote, setQuote] = useState(quotes[0]);

  const shuffle = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  useEffect(() => {
    shuffle();
  }, []);

  return [quote, shuffle];
}