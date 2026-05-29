import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  const navStyle = ({ isActive }) =>
    isActive
      ? "px-4 py-2 bg-gray-500 text-white rounded-xl"
      : "px-4 py-2 bg-white rounded-xl hover:bg-gray-300";

  return (
    <div className="min-h-screen bg-gray-400 flex items-center justify-center p-6 font-custom">
      <div className="w-full max-w-3xl bg-gray-200 rounded-2xl p-8">
        <h1 className="text-2xl font-bold mb-6">멋사 FE 6주차 과제</h1>

        <nav className="flex flex-wrap gap-3 mb-8">
          <NavLink to="/" className={navStyle}>
            홈
          </NavLink>
          <NavLink to="/quote" className={navStyle}>
            랜덤 명언
          </NavLink>
          <NavLink to="/bmi" className={navStyle}>
            BMI 계산기
          </NavLink>
          <NavLink to="/calculator" className={navStyle}>
            계산기
          </NavLink>
        </nav>

        <Outlet />
      </div>
    </div>
  );
}
