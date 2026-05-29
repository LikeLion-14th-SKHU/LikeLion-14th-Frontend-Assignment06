import { useBmi } from "../hooks/useBmi";

export default function BmiPage() {
  const { height, setHeight, weight, setWeight, result, calculate } = useBmi();

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">BMI 계산기</h2>

      <p className="mb-4 text-gray-600">
        사실 대충 키빼몸으로 계산할 예정입니다.
      </p>

      <div className="flex flex-col gap-4 max-w-sm">
        <input
          type="number"
          placeholder="키(cm)"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          className="bg-white border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500"
        />

        <input
          type="number"
          placeholder="몸무게(kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          className="bg-white border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500"
        />

        <button
          onClick={calculate}
          className="px-4 py-2 bg-gray-500 text-white rounded-xl hover:bg-gray-600"
        >
          계산하기
        </button>

        {result && (
          <div className="bg-white rounded-2xl p-4 text-gray-600">
            {result.error ? (
              <p>{result.error}</p>
            ) : (
              <>
                <p className="text-lg font-bold">
                  키빼몸 {result.score}
                </p>
                <p className="mt-1">{result.label}</p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
