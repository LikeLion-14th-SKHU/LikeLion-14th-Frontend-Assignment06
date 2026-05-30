import { useNavigate } from "react-router-dom";
import useBMI from "../hooks/useBMI";

function BMI() {
  const { height, weight, setHeight, setWeight, bmi, result } = useBMI();
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl shadow p-8">
      <h2 className="text-2xl font-bold text-center mb-6">BMI 계산기</h2>

      <input
        type="number"
        placeholder="키를 입력하세요(cm)"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
        className="border p-3 rounded-xl w-full mb-3"
      />

      <input
        type="number"
        placeholder="몸무게를 입력하세요(kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
        className="border p-3 rounded-xl w-full mb-5"
      />

      {bmi && (
        <div className="text-center bg-blue-50 rounded-xl p-4">
          <p className="text-xl font-bold">BMI: {bmi}</p>
          <p className="text-blue-500 mt-2">결과: {result}</p>
        </div>
      )}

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

export default BMI;