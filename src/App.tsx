import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { LanguageProvider } from './lib/language'
import Layout from './components/Layout'
import Home from './pages/Home'
import Today from './pages/Today'
import { StoryDetail, StoryList } from './pages/Stories'
import { SunnahDetail, SunnahList } from './pages/Sunnah'
import { DuaDetail, DuaList, DuaPractice } from './pages/Duas'
import { GameMenu, MemoryGame, QuizGame } from './pages/Games'
import Family from './pages/Family'
import Settings from './pages/Settings'
import About from './pages/About'

export default function App() {
  return (
    <LanguageProvider>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/heute" element={<Today />} />
            <Route path="/stories" element={<StoryList />} />
            <Route path="/stories/:id" element={<StoryDetail />} />
            <Route path="/sunnah" element={<SunnahList />} />
            <Route path="/sunnah/:id" element={<SunnahDetail />} />
            <Route path="/duas" element={<DuaList />} />
            <Route path="/duas/:id" element={<DuaDetail />} />
            <Route path="/duas/:id/ueben" element={<DuaPractice />} />
            <Route path="/games" element={<GameMenu />} />
            <Route path="/games/quiz" element={<QuizGame />} />
            <Route path="/games/memory" element={<MemoryGame />} />
            <Route path="/family" element={<Family />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </HashRouter>
    </LanguageProvider>
  )
}
