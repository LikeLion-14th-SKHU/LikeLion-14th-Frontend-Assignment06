import { Route, Routes } from "react-router-dom";

import Mainpage from "../components/Mainpage";
import Random from "../components/Random";
import BMI from "../components/BMI";
import Calculator from "../components/Calculator";
import NotFoundPage from "./NotFoundPage";

function Utilitypage() {
  return (
    <div className="font-gem min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <Routes>
        <Route path="/" element={<Mainpage />} />
        <Route path="/random" element={<Random />} />
        <Route path="/bmi" element={<BMI />} />
        <Route path="/calculator" element={<Calculator />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}

export default Utilitypage;