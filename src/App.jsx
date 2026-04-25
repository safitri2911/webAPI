import Navbar from "./components/Navbar"
import Content from "./components/Content"

import Dashboard from "./pages/Dashboard"
import SurahList from "./pages/SurahList"
import SurahDetail from "./pages/SurahDetail"
import About from "./pages/About"

import { BrowserRouter, Routes, Route } from "react-router-dom"

function App() {
  return (
    <BrowserRouter>
      <div style={{ display: "flex" }}>
        
        {/* SIDEBAR */}
        <Navbar />

        {/* MAIN CONTENT */}
        <div style={{ flex: 1, padding: "20px" }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/surah" element={<SurahList />} />
            <Route path="/surah/:number" element={<SurahDetail />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  )
}

export default App