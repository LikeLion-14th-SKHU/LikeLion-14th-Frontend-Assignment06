import { Link } from "react-router-dom";
import Clock from "../components/Clock";

export default function ClockPage() {
  return (
    <div className="min-h-screen bg-white p-8 flex items-center justify-center">
      <div className="w-full max-w-2xl">
        <Clock />

        <div className="mt-6">
          <Link
            to="/"
            className="px-4 py-2 rounded border border-purple-300 text-purple-500 hover:bg-purple-50"
          >
            홈으로
          </Link>
        </div>
      </div>
    </div>
  );
}