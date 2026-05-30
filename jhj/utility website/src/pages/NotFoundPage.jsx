import { useNavigate } from "react-router-dom";

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl text-center">
    

      <p className="text-xl font-bold">
        페이지를 찾을 수 없어뇨
      </p>

      <button
        onClick={() => navigate("/")}
        className="bg-blue-500 text-white px-5 py-2 rounded-xl"
      >
        홈으로 돌아가기
      </button>
    </div>
  );
}

export default NotFoundPage;