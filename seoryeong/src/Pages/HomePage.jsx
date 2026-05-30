import { NavLink } from "react-router-dom";

const menus = [
  { to: "/clock", label: "실시간 시계" },
  { to: "/quote", label: "랜덤 명언" },
  { to: "/bmi", label: "BMI 계산기" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-100 p-8 flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-2xl">
        <h1 className="text-3xl font-extrabold text-gray-900">홈</h1>

        <div className="mt-8">
          {menus.map((menu) => (
            <NavLink
              key={menu.to}
              to={menu.to}
              className={({ isActive }) =>
                isActive
                  ? "block w-full px-4 py-2 rounded bg-purple-500 text-white text-center mt-4"
                  : "block w-full px-4 py-2 rounded bg-white text-purple-500 border border-purple-300 hover:bg-purple-50 text-center mt-4"
              }
            >
              {menu.label}
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
}