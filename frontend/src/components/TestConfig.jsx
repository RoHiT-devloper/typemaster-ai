import { CATEGORIES, DIFFICULTIES, DURATIONS } from '../data/passages.js'

const Chip = ({ on, onClick, children }) => (
  <button type="button" className={`chip ${on ? 'on' : ''}`} aria-pressed={on} onClick={onClick}>{children}</button>
)

export default function TestConfig({ cfg, setCfg, onStart }) {
  const set = (k, v) => setCfg({ ...cfg, [k]: v })
  const customOk = cfg.category !== 'custom' || cfg.custom.trim().length >= 20
  return (
    <div className="card">
      <h2>Typing test</h2>
      <p className="muted">Pick your settings. The timer starts on your first keystroke.</p>

      <h3 className="lbl">Duration</h3>
      <div className="chips">
        {DURATIONS.map(([s, l]) => <Chip key={s} on={cfg.seconds === s} onClick={() => set('seconds', s)}>{l}</Chip>)}
        <label className="chip">Custom (sec){' '}
          <input type="number" min="5" max="3600" value={cfg.seconds}
                 onChange={(e) => set('seconds', Math.min(3600, Math.max(5, Number(e.target.value) || 5)))} />
        </label>
      </div>

      <h3 className="lbl">Difficulty</h3>
      <div className="chips">
        {DIFFICULTIES.map((d) => <Chip key={d} on={cfg.difficulty === d} onClick={() => set('difficulty', d)}>{d}</Chip>)}
      </div>

      <h3 className="lbl">Category</h3>
      <div className="chips">
        {CATEGORIES.map(([k, l]) => <Chip key={k} on={cfg.category === k} onClick={() => set('category', k)}>{l}</Chip>)}
      </div>

      {cfg.category === 'custom' && (
        <textarea className="custom" rows="4" placeholder="Paste or write at least 20 characters to practise…"
                  value={cfg.custom} onChange={(e) => set('custom', e.target.value)} />
      )}
      <div className="row">
        <button className="btn primary" disabled={!customOk} onClick={onStart}>Start test</button>
        {!customOk && <span className="muted">Custom text needs at least 20 characters.</span>}
      </div>
    </div>
  )
}
