import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import NotFoundPage from './pages/NotFoundPage'
import Home from './pages/Home'
import QuotePage from './pages/QuotePage'
import BmiPage from './pages/BmiPage'
import CalcPage from './pages/CalcPage'

export default function App() {
  return (
    <Routes>
      <Route path='/' element={<Layout />}>
        <Route index element={<Home />} />
        <Route path='quote' element={<QuotePage />} />
        <Route path='bmi' element={<BmiPage />}/>
        <Route path='calculator' element={<CalcPage />}/>
        <Route path='*' element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
