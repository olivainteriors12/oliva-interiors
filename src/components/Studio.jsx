import { useRef } from 'react'
import { useInView } from '../hooks/useInView.js'

export default function Studio() {
  const ref = useRef(null)
  const inView = useInView(ref)

  return (
    <section
      className={`studio${inView ? ' is-visible' : ''}`}
      id="vision"
      ref={ref}
      aria-labelledby="studio-title"
      tabIndex={-1}
    >
      <div className="studio__grid">
        <h2 className="studio__title" id="studio-title">
          Every space begins with an idea.
        </h2>
        <p className="studio__text">
          We believe great design is more than aesthetics. It is about creating meaningful
          experiences through architecture, interiors, materials and detail.
        </p>
      </div>
      <p className="studio__philosophy">
        <span>Thoughtful design.</span> <span>Timeless spaces.</span>
      </p>
    </section>
  )
}
