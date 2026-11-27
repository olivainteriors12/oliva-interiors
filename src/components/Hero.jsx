import { useRef, useState } from 'react'
import { site } from '../../site.config.js'
import { useParallax } from '../hooks/useParallax.js'
import { mailtoHref } from '../links.js'
import Button from './Button.jsx'
import Header from './Header.jsx'

const headline = ['Spaces that inspire.', 'Design that lasts.']

export default function Hero() {
  const mediaRef = useRef(null)
  const [status, setStatus] = useState('loading')
  useParallax(mediaRef, 0.18)

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__media" ref={mediaRef}>
        {status !== 'error' && (
          <img
            className={`hero__image${status === 'loaded' ? ' is-loaded' : ''}`}
            src={site.heroImage}
            alt="Exterior of an oceanfront luxury villa"
            fetchPriority="high"
            decoding="async"
            style={{
              '--focus-desktop': site.heroFocus.desktop,
              '--focus-mobile': site.heroFocus.mobile,
            }}
            onLoad={() => setStatus('loaded')}
            onError={() => setStatus('error')}
          />
        )}
      </div>
      <div className="hero__shade" aria-hidden="true" />

      <Header />

      <div className="hero__content">
        <p className="hero__kicker fade" style={{ '--delay': '0.2s' }}>
          A new creative vision is taking shape
        </p>
        <h1 className="hero__title" id="hero-title">
          {headline.map((line, i) => (
            <span className="reveal" key={line}>
              <span style={{ '--delay': `${0.35 + i * 0.18}s` }}>{line} </span>
            </span>
          ))}
        </h1>
        <div className="hero__lower fade" style={{ '--delay': '0.95s' }}>
          <p className="hero__text">
            We are preparing something special. A creative studio focused on architecture,
            interiors and thoughtful spaces. Our new digital home is coming soon.
          </p>
          <div className="hero__actions">
            <Button href={mailtoHref}>Get in touch</Button>
            <Button href="#vision" variant="outline">Our vision</Button>
          </div>
        </div>
      </div>

      <div className="hero__base fade" style={{ '--delay': '1.2s' }}>
        <div className="progress" aria-hidden="true"><span /></div>
        <div className="hero__base-row">
          <p className="hero__launch">Coming Soon — {site.launchYear}</p>
          <a className="scroll-cue" href="#vision">
            Scroll
            <span className="scroll-cue__line" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
