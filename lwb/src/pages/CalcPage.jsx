import { useCalculator } from "../hooks/useCalculator";

export default function CalculatorPage() {
  const { a, setA, b, setB, result, calculate } = useCalculator();

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">계산기</h2>

      <div className="flex flex-col gap-4 max-w-sm">
        <input
          type="number"
          placeholder="첫 번째 숫자"
          value={a}
          onChange={(e) => setA(e.target.value)}
          className="bg-white border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500"
        />

        <input
          type="number"
          placeholder="두 번째 숫자"
          value={b}
          onChange={(e) => setB(e.target.value)}
          className="bg-white border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500"
        />

        <div className="flex gap-2">
          {["+", "-", "×", "÷"].map((op) => (
            <button
              key={op}
              onClick={() => calculate(op)}
              className="flex-1 px-4 py-2 bg-gray-500 text-white rounded-xl hover:bg-gray-600"
            >
              {op}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-4">
          <p className="text-lg font-bold text-gray-600">
            {result ?? "계산 결과"}
          </p>
        </div>
      </div>
    </div>
  );
}
