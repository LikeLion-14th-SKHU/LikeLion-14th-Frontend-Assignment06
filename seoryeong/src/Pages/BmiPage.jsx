import { useState } from "react";
import { Link } from "react-router-dom";

export default function BmiPage() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");

  // 키(cm) -> m 로 바꾸고, BMI = 몸무게 / (키 * 키)
  const heightM = height / 100;
  const bmi = weight / (heightM * heightM);

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-2xl">
        <h1 className="text-2xl font-bold text-gray-900">BMI 계산기</h1>

        <div className="mt-6">
          <input
            placeholder="키 (cm)"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="border border-gray-300 rounded px-4 py-2 w-full"
          />
          <input
            placeholder="몸무게 (kg)"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="border border-gray-300 rounded px-4 py-2 w-full mt-4"
          />
        </div>

        {height && weight && (
          <p className="text-lg text-gray-700 mt-6">
            당신의 BMI: {Math.floor(bmi * 10) / 10}
          </p>
        )}

        <div className="mt-8">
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