import { Link } from "react-router-dom";
import BackButton from "../components/BackButton";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center mt-10 font-mono">
      <h2 className="text-3xl font-bold mb-4">404</h2>
      <p className="mb-4">페이지를 찾을 수 없어요</p>
          <BackButton />
    </div>
  );
}