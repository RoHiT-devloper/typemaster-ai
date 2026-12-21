const FEATURES = [
  ['Accurate typing engine', 'Raw WPM, net WPM, accuracy and errors, calculated with the standard 5-character word.'],
  ['Structured lessons', 'Home row to advanced exercises with finger guidance and progress tracking.'],
  ['AI typing coach', 'Feedback built from your real mistakes, weak keys and practice history.'],
  ['Deep analytics', 'WPM and accuracy trends, error distribution and personal records.'],
  ['Leaderboards', 'Daily, weekly, monthly and all-time rankings with anti-cheat checks.'],
  ['Any text you need', 'Code, business, science, literature, random words or your own text.'],
]
const STEPS = [['1', 'Take a test', 'Pick a duration, difficulty and category.'], ['2', 'See your weak spots', 'We track every mistyped key and combination.'], ['3', 'Practice what matters', 'Get a daily plan from your AI coach.']]
const PLANS = [['Free', '$0', ['All typing tests', 'Basic lessons', 'Weekly summary']], ['Pro', '$6/mo', ['AI coach plans', 'Full analytics', 'Custom passages', 'Leaderboard badge']], ['Team', '$4/user', ['Everything in Pro', 'Team dashboards', 'Admin controls']]]
const FAQ = [['How is WPM calculated?', 'Net WPM = correct characters ÷ 5 ÷ minutes elapsed. Raw WPM counts every character typed.'], ['Can I paste text to cheat?', 'No. Paste is blocked and results are validated on the server.'], ['Does the AI slow down my test?', 'Never. AI runs separately from the typing screen.']]

export const Features = () => (
  <section id="features"><div className="wrap">
    <h2 className="center">Everything you need to type better</h2>
    <div className="grid" style={{ marginTop: 32 }}>
      {FEATURES.map(([t, d]) => <div className="card" key={t}><h3>{t}</h3><p className="muted">{d}</p></div>)}
    </div></div></section>
)
export const HowItWorks = () => (
  <section id="how"><div className="wrap">
    <h2 className="center">How it works</h2>
    <div className="grid" style={{ marginTop: 32 }}>
      {STEPS.map(([n, t, d]) => <div className="card" key={n}><span className="price">{n}</span><h3>{t}</h3><p className="muted">{d}</p></div>)}
    </div></div></section>
)
export const Pricing = () => (
  <section id="pricing"><div className="wrap">
    <h2 className="center">Simple pricing</h2>
    <div className="grid" style={{ marginTop: 32 }}>
      {PLANS.map(([n, p, f]) => (
        <div className={`card ${n === 'Pro' ? 'feat-hl' : ''}`} key={n}>
          <h3>{n}</h3><div className="price">{p}</div>
          <ul className="muted">{f.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>))}
    </div></div></section>
)
export const Faq = () => (
  <section id="faq"><div className="wrap" style={{ maxWidth: 720 }}>
    <h2 className="center">FAQ</h2>
    {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p className="muted">{a}</p></details>)}
  </div></section>
)
export const Footer = () => (
  <footer><div className="wrap">© {new Date().getFullYear()} TypeMaster AI — Practice Smarter. Type Faster. Master Every Keystroke.</div></footer>
)
