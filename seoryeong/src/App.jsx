import { Routes, Route } from "react-router-dom";
import HomePage from "./Pages/HomePage";
import ClockPage from "./Pages/ClockPage";
import QuotePage from "./Pages/QuotePage";
import BmiPage from "./Pages/BmiPage";
import NotFoundPage from "./Pages/NotFoundPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/clock" element={<ClockPage />} />
      <Route path="/quote" element={<QuotePage />} />
      <Route path="/bmi" element={<BmiPage />} />
      <Route path="/*" element={<NotFoundPage />} />
    </Routes>
  );
}