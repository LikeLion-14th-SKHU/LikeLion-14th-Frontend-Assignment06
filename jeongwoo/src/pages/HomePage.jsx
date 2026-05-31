import { useNavigate } from "react-router-dom";


export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center mt-10 font-mono">
      <h2 className="text-3xl font-bold mb-8">미니 유틸리티</h2>
      <div className="flex gap-4">
        <button
          className="w-28 h-28 bg-purple-400 hover:bg-purple-500 text-white text-lg font-semibold rounded-xl"
          onClick={() => navigate("/calculating")}
        >
          계산기
        </button>
        <button
          className="w-28 h-28  bg-purple-400 hover:bg-purple-500 text-white text-lg font-semibold rounded-xl"
          onClick={() => navigate("/remember")}
        >
          기억하기
        </button>
        <button
          className="w-28 h-28 bg-purple-400 hover:bg-purple-500 text-white text-lg font-semibold rounded-xl"
          onClick={() => navigate("/date")}
        >
          날짜
        </button>
      </div>
    </div>
  );
}