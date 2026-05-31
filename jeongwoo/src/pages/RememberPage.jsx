import { useState, useEffect } from "react";
import BackButton from "../components/BackButton";

const quotes = [
    {text: "모르면 질문하기❗"},
    {text: "공지는 꼼꼼히 읽기❗"},
    {text: "과제는 늦지않기 과제는 늦지않기 과제는 늦지않기 과제는 늦지않기\n 과제는 늦지않기 과제는 늦지않기 과제는 늦지않기 과제는 늦지않기\n 과제는 늦지않기 과제는 늦지않기 과제는 늦지않기 과제는 늦지않기\n 과제는 늦지않기 과제는 늦지않기 과제는 늦지않기 과제는 늦지않기\n 과제는 늦지않기 과제는 늦지않기 과제는 늦지않기 과제는 늦지않기\n과제는 늦지않기 과제는 늦지않기 과제는 늦지않기 과제는 늦지않기\n", color: "red"},
    {text: "벌금 5000❗"},
];


export default function RememberPage() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % quotes.length);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center mt-10 font-mono">
      <h2 className="text-6xl text-red-600 font-bold mb-8 font-mono">❗기억해❗</h2>
      <p className={`text-xl text-center px-4`} style={{ color: quotes[index].color }}>
        {quotes[index].text}
      </p>
        <BackButton />
    </div>
  );
}