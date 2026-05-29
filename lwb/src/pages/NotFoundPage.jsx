import { useNavigate } from "react-router-dom";

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl p-8 text-center">
      <h2 className="text-3xl font-bold mb-4">404</h2>
      <p className="mb-6 text-gray-600">page not founded.</p>

      <button
        onClick={() => navigate("/")}
        className="px-4 py-2 bg-gray-500 text-white rounded-xl hover:bg-gray-600"
      >
        홈으로 이동
      </button>
    </div>
  );
}
