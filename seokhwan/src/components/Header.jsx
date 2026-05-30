import { NavLink } from "react-router-dom"

function Header() {
    const linkClass = ({ isActive }) => {
        if (isActive) {
            return "rounded-md bg-white py-2.5 text-center font-bold text-slate-900"
        }

        return "rounded-md py-2.5 text-center font-bold text-slate-500"
    }

    return (
        <header className="flex flex-col gap-[18px]">
            <div>
                <p className="mb-1 text-sm text-slate-400">내 주식</p>
                <h1 className="text-3xl font-bold">투자 현황</h1>
            </div>
            <nav className="grid grid-cols-4 gap-1 rounded-lg bg-slate-100 p-1">
                <NavLink className={linkClass} to="/">홈</NavLink>
                <NavLink className={linkClass} to="/Profit">수익</NavLink>
                <NavLink className={linkClass} to="/Loss">손실</NavLink>
                <NavLink className={linkClass} to="/Regret">관심</NavLink>
            </nav>
        </header>
    )
}

export default Header
