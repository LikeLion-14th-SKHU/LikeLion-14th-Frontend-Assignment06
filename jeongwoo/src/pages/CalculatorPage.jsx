import useCalculator from "../hooks/useCalculator";
import BackButton from "../components/BackButton";

export default function CalculatingPage() {
  const { calc, getNum, getOper, getResult, delCalc, allClear } = useCalculator();

  return (
    <div className="flex flex-col items-center mt-5 font-mono">
      <h2 className="text-2xl font-bold mb-4">계산기</h2>

      <input
        readOnly
        value={calc}
        className="w-72 h-12 text-2xl text-right pr-3 mb-3 border-2 border-purple-400 rounded-lg"
      />

      <div className="grid grid-cols-4 gap-2 w-72">
        <button onClick={allClear} className="h-16 text-xl bg-gray-300 hover:bg-gray-400 rounded-lg">AC</button>
        <button onClick={delCalc} className="h-16 text-xl bg-gray-300 hover:bg-gray-400 rounded-lg">DEL</button>
        <button value="%" onClick={getOper} className="h-16 text-xl bg-purple-400 hover:bg-purple-500 text-white rounded-lg">%</button>
        <button value="÷" onClick={getOper} className="h-16 text-xl bg-purple-400 hover:bg-purple-500 text-white rounded-lg">÷</button>

        <button value="7" onClick={getNum} className="h-16 text-xl bg-gray-100 hover:bg-gray-200 rounded-lg">7</button>
        <button value="8" onClick={getNum} className="h-16 text-xl bg-gray-100 hover:bg-gray-200 rounded-lg">8</button>
        <button value="9" onClick={getNum} className="h-16 text-xl bg-gray-100 hover:bg-gray-200 rounded-lg">9</button>
        <button value="×" onClick={getOper} className="h-16 text-xl bg-purple-400 hover:bg-purple-500 text-white rounded-lg">×</button>

        <button value="4" onClick={getNum} className="h-16 text-xl bg-gray-100 hover:bg-gray-200 rounded-lg">4</button>
        <button value="5" onClick={getNum} className="h-16 text-xl bg-gray-100 hover:bg-gray-200 rounded-lg">5</button>
        <button value="6" onClick={getNum} className="h-16 text-xl bg-gray-100 hover:bg-gray-200 rounded-lg">6</button>
        <button value="-" onClick={getOper} className="h-16 text-xl bg-purple-400 hover:bg-purple-500 text-white rounded-lg">-</button>

        <button value="1" onClick={getNum} className="h-16 text-xl bg-gray-100 hover:bg-gray-200 rounded-lg">1</button>
        <button value="2" onClick={getNum} className="h-16 text-xl bg-gray-100 hover:bg-gray-200 rounded-lg">2</button>
        <button value="3" onClick={getNum} className="h-16 text-xl bg-gray-100 hover:bg-gray-200 rounded-lg">3</button>
        <button value="+" onClick={getOper} className="h-16 text-xl bg-purple-400 hover:bg-purple-500 text-white rounded-lg">+</button>

        <button value="0" onClick={getNum} className="col-span-2 h-16 text-xl bg-gray-100 hover:bg-gray-200 rounded-lg">0</button>
        <button value="." onClick={getNum} className="h-16 text-xl bg-gray-100 hover:bg-gray-200 rounded-lg">.</button>
        <button onClick={getResult} className="h-16 text-xl bg-purple-400 hover:bg-purple-500 text-white rounded-lg">=</button>
      </div>

      <BackButton />
    </div>
  );
}