const Stat = ({ v, l, hint }) => (
  <div className="stat card" title={hint}><b>{v}</b><span className="muted">{l}</span></div>
)

export default function Results({ r, onRetry, onChange }) {
  const top = Object.entries(r.missed).sort((a, b) => b[1] - a[1]).slice(0, 5)
  return (
    <div className="card">
      <h2>Results</h2>
      <div className="grid" style={{ margin: '20px 0' }}>
        <Stat v={Math.round(r.netWpm)} l="Net WPM" hint="Correct characters ÷ 5 ÷ minutes" />
        <Stat v={Math.round(r.rawWpm)} l="Raw WPM" hint="Every keystroke ÷ 5 ÷ minutes" />
        <Stat v={`${r.accuracy.toFixed(1)}%`} l="Accuracy" hint="Correct keystrokes ÷ total keystrokes" />
        <Stat v={r.errors} l="Uncorrected errors" hint="Wrong characters left on screen" />
        <Stat v={r.corrected} l="Corrected mistakes" hint="Wrong characters fixed with backspace" />
        <Stat v={`${Math.round(r.elapsedMs / 1000)}s`} l="Time typed" />
      </div>
      <h3>Most missed keys</h3>
      {top.length === 0 ? <p className="muted">No missed keys. Clean run.</p> : (
        <p>{top.map(([k, n]) => <span className="chip on" key={k}>{k === ' ' ? 'space' : k} × {n}</span>)}</p>
      )}
      <div className="row">
        <button className="btn primary" onClick={onRetry}>Try again</button>
        <button className="btn" onClick={onChange}>Change settings</button>
      </div>
    </div>
  )
}
