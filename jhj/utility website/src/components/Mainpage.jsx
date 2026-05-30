import { useNavigate } from "react-router-dom";

function Mainpage() {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl shadow p-8 text-center">
      <h1 className="text-3xl font-bold mb-3">
        미니 유틸리티 웹사이트
      </h1>

      <p className="text-gray-600 mb-8">
        필요한 기능을 선택하세여
      </p>

      <div className="flex flex-col gap-4">
        <button
          onClick={() => navigate("/random")}
          className="bg-blue-300 text-white p-3 rounded-xl hover:bg-blue-400"
        >
          랜덤 음식 추천
        </button>

        <button
          onClick={() => navigate("/bmi")}
          className="bg-blue-300 text-white p-3 rounded-xl hover:bg-blue-400"
        >
          BMI 계산기
        </button>

        <button
          onClick={() => navigate("/calculator")}
          className="bg-blue-300 text-white p-3 rounded-xl hover:bg-blue-400"
        >
          계산기
        </button>
      </div>
    </div>
  );
}

export default Mainpage;