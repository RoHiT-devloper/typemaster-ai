import { useState, useEffect } from 'react'
import TypingPreview from './components/TypingPreview.jsx'
import { Features, HowItWorks, Pricing, Faq, Footer } from './components/Sections.jsx'

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('tm-theme') || 'dark')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('tm-theme', theme)
  }, [theme])

  return (
    <>
      <nav className="nav"><div className="wrap">
        <a href="#top" className="logo">Type<span>Master</span> AI</a>
        <div className="links">
          <a href="#top">Home</a><a href="#try">Typing Test</a><a href="#features">Lessons</a>
          <a href="#features">AI Coach</a><a href="#features">Leaderboard</a><a href="#pricing">Pricing</a>
        </div>
        <button className="btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">
          {theme === 'dark' ? 'Light' : 'Dark'}
        </button>
      </div></nav>
      <header className="hero" id="top"><div className="wrap">
        <h1>Master Your Typing. Unlock Your Productivity.</h1>
        <p className="muted">Improve your typing speed, accuracy and confidence with intelligent practice, real-time analytics and your personal AI typing coach.</p>
        <div className="row">
          <a className="btn primary" href="#try">Start Typing</a>
          <a className="btn" href="#features">Explore Features</a>
        </div>
      </div></header>
      <section id="try" style={{ paddingTop: 0 }}><div className="wrap"><TypingPreview /></div></section>
      <Features /><HowItWorks /><Pricing /><Faq /><Footer />
    </>
  )
}
