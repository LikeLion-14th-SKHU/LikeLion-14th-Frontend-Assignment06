import { useNavigate } from "react-router-dom";
import useCalculator from "../hooks/useCalculator";

function Calculator() {
  const { num1, num2, result, setNum1, setNum2, calculate } =
    useCalculator();

  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl shadow p-8 w-full max-w-md">
      <h2 className="text-2xl font-bold text-center mb-6">계산기</h2>

      <input
        type="number"
        placeholder="첫 번째 숫자"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
        className="border p-3 rounded-xl w-full mb-3"
      />

      <input
        type="number"
        placeholder="두 번째 숫자"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
        className="border p-3 rounded-xl w-full mb-4"
      />

      <div className="grid grid-cols-4 gap-2 mb-4">
        <button
          onClick={() => calculate("+")}
          className="bg-blue-400 text-white p-2 rounded-xl"
        >
          +
        </button>

        <button
          onClick={() => calculate("-")}
          className="bg-blue-500 text-white p-2 rounded-xl"
        >
          -
        </button>

        <button
          onClick={() => calculate("*")}
          className="bg-blue-400 text-white rounded-xl"
        >
          ×
        </button>

        <button
          onClick={() => calculate("/")}
          className="bg-blue-400 text-white p-2 rounded-xl"
        >
          ÷
        </button>
      </div>

      <p className="text-center text-xl font-bold">결과: {result}</p>

      <div className="text-center">
        <button
          onClick={() => navigate("/")}
          className="text-blue-500 font-bold"
        >
          홈으로 돌아가기
        </button>
      </div>
    </div>
  );
}

export default Calculator;