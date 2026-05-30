import { useNavigate } from "react-router-dom";
import useRandom from "../hooks/useRandom";

function Random() {
  const { quote, changeQuote } = useRandom();
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl shadow p-8  space-y-3 text-center">
      <h2 className="text-2xl font-bold ">랜덤 음식</h2>

      <p className="text-lg ">"{quote}"</p>

      <button
        onClick={changeQuote}
        className="bg-blue-400 text-white px-5 py-2 rounded-xl hover:bg-blue-500"
      >
        다른 음식으로 바꾸기
      </button>

      <div>
        <button
          onClick={() => navigate("/")}
          className="text-blue-00 font-bold"
        >
          홈으로 돌아가기
        </button>
      </div>
    </div>
  );
}

export default Random;