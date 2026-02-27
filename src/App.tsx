import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import InfoCard from './components/InfoCard'
import AboutMe from './pages/aboutme'
import Game from './pages/games'
import Interests from './pages/interests'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-white dark:bg-gray-900 flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<InfoCard />} />
          <Route path="/aboutme" element={<AboutMe />} />
          <Route path="/interests" element={<Interests />} />
          <Route path="/game" element={<Game />} />
        </Routes>
      </main>
      <Footer />   {/* ← aquí */}
    </div>
  )
}
