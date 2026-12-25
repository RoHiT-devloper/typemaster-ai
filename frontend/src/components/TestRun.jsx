import { useEffect, useRef } from 'react'
import { useTypingTest } from '../hooks/useTypingTest.js'

export default function TestRun({ passage, seconds, onFinish, onRestart, onExit }) {
  const { state, live, remainingMs, onKey } = useTypingTest(passage, seconds * 1000)
  const box = useRef(null)
  useEffect(() => { box.current?.focus() }, [])
  useEffect(() => { if (state.endedAt) onFinish(live) }, [state.endedAt]) // eslint-disable-line

  const handleKey = (e) => {
    if (e.key === 'Escape') { e.preventDefault(); onRestart(); return }
    onKey(e)
  }
  const t = state.typed.length
  return (
    <div className="card">
      <div className="stats" aria-live="off">
        <div className="stat"><b>{Math.ceil(remainingMs / 1000)}s</b><span className="muted">Time left</span></div>
        <div className="stat"><b>{Math.round(live.netWpm)}</b><span className="muted">Net WPM</span></div>
        <div className="stat"><b>{live.accuracy.toFixed(0)}%</b><span className="muted">Accuracy</span></div>
      </div>
      <div ref={box} className="typebox big" tabIndex={0} role="textbox" aria-label="Typing area"
           onKeyDown={handleKey} onPaste={(e) => e.preventDefault()} onDrop={(e) => e.preventDefault()}>
        {[...passage].map((ch, i) => {
          const cls = i < t ? (state.typed[i] === ch ? 'c-ok' : 'c-bad') : 'c-todo'
          return <span key={i} className={i === t ? `${cls} c-cur` : cls}>{ch}</span>
        })}
      </div>
      <p className="muted">Press Esc to restart. Paste is disabled.</p>
      <div className="row">
        <button className="btn" onClick={onRestart}>Restart</button>
        <button className="btn" onClick={onExit}>Change settings</button>
      </div>
    </div>
  )
}
