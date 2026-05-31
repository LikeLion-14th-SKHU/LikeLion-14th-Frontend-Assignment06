import { useNavigate } from "react-router-dom";

export default function BackButton() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/")}
      className="mt-6 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded"
    >
      홈으로
    </button>
  );
}