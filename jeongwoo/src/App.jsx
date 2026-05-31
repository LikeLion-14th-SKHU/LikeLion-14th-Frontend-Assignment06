import { Routes, Route } from "react-router-dom"; // 

import HomePage from "./pages/HomePage";
import DatePage from "./pages/DatePage";
import CalculatorPage from "./pages/CalculatorPage";
import RememberPage from "./pages/RememberPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />       
      <Route path="/date" element={<DatePage />} />
      <Route path="/calculating" element={<CalculatorPage />} />  
      <Route path="/remember" element={<RememberPage />} />
      <Route path="*" element={<NotFoundPage />} />     
    </Routes>
  );
}