import { useState, useRef, useEffect } from 'react'
import { rawWpm, netWpm, accuracy, countCorrect } from '../engine/typing.js'

const PASSAGE = `Mirror Reflection – A Detailed Passage (Approximately 1000 Words)

The Science of Reflection in Mirrors

Reflection is one of the most fascinating phenomena in physics. We experience it almost every day, whether we look at ourselves in a mirror, see the reflection of trees in a lake, or notice sunlight bouncing off a glass window. Reflection occurs when light rays strike a surface and return into the same medium instead of passing through it. Mirrors are specially designed surfaces that reflect light in a controlled manner, allowing us to see clear images of objects.

A mirror is generally made of a smooth piece of glass with a thin reflective coating, usually made of aluminium or silver, on one side. The glass protects the reflective coating and provides a smooth surface. When light falls on the mirror, it bounces back, creating an image that appears to be behind the mirror. This process is known as mirror reflection.

The basic principle of mirror reflection is explained by the laws of reflection. According to the first law, the angle of incidence is always equal to the angle of reflection. The angle of incidence is the angle between the incoming light ray and the normal, which is an imaginary line perpendicular to the mirror's surface at the point where light strikes it. Similarly, the angle of reflection is the angle between the reflected ray and the normal. According to the second law, the incident ray, reflected ray, and normal all lie in the same plane.

There are mainly three types of mirrors: plane mirrors, concave mirrors, and convex mirrors. Each type has different properties and applications.

A plane mirror is a flat reflecting surface that produces an image with the same size as the original object. The image formed by a plane mirror is virtual, erect, and laterally inverted. A virtual image is an image that cannot be obtained on a screen because the reflected light rays do not actually meet. An erect image appears upright, just like the original object. Lateral inversion means that the left side of an object appears to be the right side in its reflection, and the right side appears to be the left side.

For example, when we stand in front of a plane mirror and raise our right hand, the reflection appears to raise its left hand. This happens because of lateral inversion. Interestingly, the mirror does not actually reverse the left and right sides. Instead, it reverses the direction perpendicular to its surface, which creates the impression of left-right reversal.

Plane mirrors are commonly used in bathrooms, dressing rooms, salons, shops, and vehicles. They help people observe their appearance and are also used in scientific instruments. Periscopes, for example, use plane mirrors to allow people to see objects that are not directly visible.

A concave mirror is a spherical mirror whose reflecting surface curves inward, similar to the inside of a spoon. It is also known as a converging mirror because parallel rays of light falling on it converge at a point called the principal focus after reflection. Concave mirrors have the ability to produce different types of images depending on the position of the object.

When an object is placed very close to a concave mirror, the image formed is virtual, erect, and magnified. This property makes concave mirrors useful as shaving mirrors and makeup mirrors. They are also used by dentists to observe enlarged images of teeth.

When an object is placed farther away from a concave mirror, the image may become real and inverted. A real image is formed when reflected light rays actually meet at a point. Such images can be obtained on a screen. Concave mirrors are also used in reflecting telescopes, headlights, torches, and solar furnaces. In headlights and torches, a light source is placed near the focus so that the reflected rays travel approximately parallel to one another.

A convex mirror is a spherical mirror whose reflecting surface curves outward, similar to the outside of a spoon. It is known as a diverging mirror because parallel rays of light spread out after reflection. A convex mirror always produces a virtual, erect, and diminished image, regardless of the position of the object.

One of the most important applications of convex mirrors is in vehicles. They are commonly used as rear-view and side-view mirrors because they provide a wider field of view than plane mirrors. This allows drivers to observe a larger area behind and beside their vehicles. However, objects reflected in convex mirrors appear smaller and may seem farther away than they actually are. Therefore, drivers must be careful while judging distances.

Mirror reflection is also responsible for several interesting optical phenomena. For example, when we look into two mirrors placed at an angle, multiple images can be formed. This principle is used in kaleidoscopes, which create beautiful and symmetrical patterns. A kaleidoscope contains mirrors arranged at particular angles, along with small coloured pieces of glass or plastic. As light reflects repeatedly between the mirrors, colourful patterns appear.

Another interesting application of reflection is the use of solar cookers. Some solar cookers use concave or specially arranged reflecting surfaces to concentrate sunlight onto a cooking vessel. The concentrated solar energy increases the temperature and helps cook food without requiring conventional fuel.

Reflection is not limited to mirrors. It also occurs on water surfaces, polished metals, glass, and other smooth materials. When light strikes a smooth surface, regular reflection takes place, producing a clear image. On rough surfaces, light is reflected in many different directions, resulting in diffuse reflection. This is why we can see most objects around us even though they do not behave like mirrors.

The human eye also depends on reflected light to help us see the world. Light from a source falls on objects and reflects into our eyes. The eye receives this light and sends signals to the brain, allowing us to recognise shapes, colours, sizes, and distances.

In conclusion, mirror reflection is an essential phenomenon in our daily lives and plays an important role in science, technology, and various practical applications. From simple household mirrors to advanced telescopes and vehicle mirrors, the principles of reflection help us understand and interact with the world around us. By studying the laws of reflection and the properties of different mirrors, we can better understand how light behaves and how optical devices are designed. Mirror reflection demonstrates how a simple physical phenomenon can have countless useful applications in everyday life.

Topic: Reflection of Light by Mirrors
Subject: Physics
Level: School / General Science`

export default function TypingPreview() {
  const [typed, setTyped] = useState('')
  const [keys, setKeys] = useState(0) // every keystroke, including mistakes
  const [start, setStart] = useState(null)
  const [now, setNow] = useState(0)
  const done = typed.length >= PASSAGE.length
  const ref = useRef(null)

  useEffect(() => {
    if (!start || done) return
    const t = setInterval(() => setNow(Date.now()), 200)
    return () => clearInterval(t)
  }, [start, done])

  const onKeyDown = (e) => {
    if (done || e.ctrlKey || e.metaKey || e.altKey) return
    if (e.key === 'Backspace') { e.preventDefault(); setTyped((t) => t.slice(0, -1)); return }
    if (e.key.length !== 1) return
    e.preventDefault()
    if (!start) { setStart(Date.now()); setNow(Date.now()) } // timer starts on first keystroke
    setKeys((k) => k + 1)
    setTyped((t) => t + e.key)
    if (typed.length + 1 >= PASSAGE.length) setNow(Date.now())
  }

  const reset = () => { setTyped(''); setKeys(0); setStart(null); setNow(0); ref.current?.focus() }
  const ms = start ? now - start : 0
  const correct = countCorrect(PASSAGE, typed)

  return (
    <div className="card" aria-label="Interactive typing preview">
      <strong>Try it now</strong> <span className="muted">— click the box and start typing</span>
      <div ref={ref} className="typebox" tabIndex={0} onKeyDown={onKeyDown}
           onPaste={(e) => e.preventDefault()} role="textbox" aria-label="Typing area">
        {[...PASSAGE].map((ch, i) => {
          const cls = i < typed.length ? (typed[i] === ch ? 'c-ok' : 'c-bad') : 'c-todo'
          return <span key={i} className={i === typed.length ? `${cls} c-cur` : cls}>{ch}</span>
        })}
      </div>
      <div className="stats" aria-live="polite">
        <div className="stat"><b>{Math.round(netWpm(correct, ms))}</b><span className="muted">Net WPM</span></div>
        <div className="stat"><b>{Math.round(rawWpm(keys, ms))}</b><span className="muted">Raw WPM</span></div>
        <div className="stat"><b>{accuracy(correct, keys).toFixed(0)}%</b><span className="muted">Accuracy</span></div>
        <div className="stat"><b>{keys - correct}</b><span className="muted">Errors</span></div>
      </div>
      {done && <div className="row"><button className="btn primary" onClick={reset}>Try again</button></div>}
    </div>
  )
}
