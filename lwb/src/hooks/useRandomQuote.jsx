import { useState } from "react";

export default function useRandomQuote() {
  const quotes = [
    "일찍 일어나는 새가 피곤하다.",
    "티끌 모아 티끌",
    "고생 끝에 병이 온다.",
    "안 되면 말고.",
  ];

  const [quote, setQuote] = useState(quotes[0]);

  const changeQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  return { quote, changeQuote };
}
