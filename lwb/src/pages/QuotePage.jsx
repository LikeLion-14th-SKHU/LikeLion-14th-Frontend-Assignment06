import useRandomQuote from "../hooks/useRandomQuote";

export default function QuotePage() {
  const { quote, changeQuote } = useRandomQuote();
  
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">랜덤 명언</h2>

      <div className="bg-white rounded-2xl p-6 mb-4">
        <p className="text-lg font-semibold text-gray-600">{quote}</p>
      </div>

      <button 
        onClick={changeQuote}
        className="px-4 py-2 bg-gray-500 text-white rounded-xl hover:bg-gray-600">
        명언 바꾸기
      </button>
    </div>
  );
}
