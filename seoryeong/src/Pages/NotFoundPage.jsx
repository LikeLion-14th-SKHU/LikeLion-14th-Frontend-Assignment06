import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-8 flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-2xl text-center">
        <h1 className="text-4xl font-extrabold text-gray-900">404</h1>
        <p className="text-lg text-gray-600 mt-4">페이지를 찾을 수 없습니다</p>

        <div className="mt-8">
          <Link
            to="/"
            className="px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-700"
          >
            홈으로
          </Link>
        </div>
      </div>
    </div>
  );
}