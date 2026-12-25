import { useState, useEffect } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import TypingPreview from './components/TypingPreview.jsx'
import TypingTest from './pages/TypingTest.jsx'
import { Features, HowItWorks, Pricing, Faq, Footer } from './components/Sections.jsx'

function Landing() {
  return (
    <>
      <header className="hero" id="top"><div className="wrap">
        <h1>Master Your Typing. Unlock Your Productivity.</h1>
        <p className="muted">Improve your typing speed, accuracy and confidence with intelligent practice, real-time analytics and your personal AI typing coach.</p>
        <div className="row">
          <Link className="btn primary" to="/test">Start Typing</Link>
          <a className="btn" href="#features">Explore Features</a>
        </div>
      </div></header>
      <section id="try" style={{ paddingTop: 0 }}><div className="wrap"><TypingPreview /></div></section>
      <Features /><HowItWorks /><Pricing /><Faq />
    </>
  )
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('tm-theme') || 'dark')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('tm-theme', theme)
  }, [theme])

  return (
    <>
      <nav className="nav"><div className="wrap">
        <Link to="/" className="logo">Type<span>Master</span> AI</Link>
        <div className="links">
          <Link to="/">Home</Link><Link to="/test">Typing Test</Link>
          <a href="/#features">Lessons</a><a href="/#features">AI Coach</a>
          <a href="/#features">Leaderboard</a><a href="/#pricing">Pricing</a>
        </div>
        <button className="btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">
          {theme === 'dark' ? 'Light' : 'Dark'}
        </button>
      </div></nav>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/test" element={<TypingTest />} />
      </Routes>
      <Footer />
    </>
  )
}
