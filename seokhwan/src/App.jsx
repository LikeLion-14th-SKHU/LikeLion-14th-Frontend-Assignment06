import { Route, Routes, useNavigate } from "react-router-dom"
import Header from "./components/Header"
import SummaryCard from "./components/summaryCard"
import LossPage from "./pages/Loss"
import ProfitPage from "./pages/Profit"
import RegretPage from "./pages/Regret"
import NotFoundPage from "./pages/NotFoundPage"

function Home() {
  const navigate = useNavigate()

  return (
    <section>
      <SummaryCard />
      <div className="grid gap-2.5">
        <button className="rounded-lg bg-slate-100 p-4 text-left font-bold text-slate-900" onClick={() => navigate("/Profit")}>
          수익 종목
        </button>
        <button className="rounded-lg bg-slate-100 p-4 text-left font-bold text-slate-900" onClick={() => navigate("/Loss")}>
          손실 종목
        </button>
        <button className="rounded-lg bg-slate-100 p-4 text-left font-bold text-slate-900" onClick={() => navigate("/Regret")}>
          관심 종목
        </button>
      </div>
    </section>
  )
}

function App() {
  return (
    <div className="flex min-h-screen justify-center bg-slate-300 p-6 text-slate-900">
      <main className="min-h-[calc(100vh-48px)] w-full max-w-[430px] rounded-lg bg-white px-5 py-6">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Profit" element={<ProfitPage />} />
          <Route path="/Loss" element={<LossPage />} />
          <Route path="/Regret" element={<RegretPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
