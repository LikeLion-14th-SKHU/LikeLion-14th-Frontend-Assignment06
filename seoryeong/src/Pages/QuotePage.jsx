import { Link } from "react-router-dom";
import useRandomQuote from "../Hooks/useRandomQuote";

export default function QuotePage() {
  const [quote, shuffle] = useRandomQuote();

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-2xl">
        <h1 className="text-2xl font-bold text-gray-900">오늘의 랜덤 명언</h1>
        <p className="text-lg text-gray-700 mt-6">{quote}</p>

        <div className="mt-8 flex gap-4">
          <button
            onClick={shuffle}
            className="px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-700 active:scale-95 transition"
          >
            다른 명언 보기
          </button>
          <Link
            to="/"
            className="px-4 py-2 rounded bg-gray-200 text-gray-800 hover:bg-gray-300"
          >
            홈으로
          </Link>
        </div>
      </div>
    </div>
  );
}