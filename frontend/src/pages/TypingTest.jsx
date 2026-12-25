import { useState } from 'react'
import TestConfig from '../components/TestConfig.jsx'
import TestRun from '../components/TestRun.jsx'
import Results from '../components/Results.jsx'
import { buildPassage } from '../data/passages.js'

export default function TypingTest() {
  const [cfg, setCfg] = useState({ category: 'general', difficulty: 'intermediate', seconds: 30, custom: '' })
  const [run, setRun] = useState(null)       // { id, passage }
  const [result, setResult] = useState(null)

  const start = () => { setResult(null); setRun({ id: Date.now(), passage: buildPassage(cfg) }) }
  const exit = () => { setResult(null); setRun(null) }

  return (
    <div className="wrap" style={{ padding: '40px 20px' }}>
      {result ? <Results r={result} onRetry={start} onChange={exit} />
        : run ? <TestRun key={run.id} passage={run.passage} seconds={cfg.seconds}
                         onFinish={setResult} onRestart={() => setRun({ ...run, id: Date.now() })} onExit={exit} />
        : <TestConfig cfg={cfg} setCfg={setCfg} onStart={start} />}
    </div>
  )
}
