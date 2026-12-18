import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang, UI } from '../i18n'
import { WORKS } from '../data/content'
import { Reveal } from '../components/Reveal'
import { PlaceholderFigure } from '../components/PlaceholderFigure'
import { Lightbox } from '../components/Lightbox'

interface Zoom {
  src?: string
  label: string
}

export function DigitalCreative() {
  const { pick } = useLang()
  const [zoom, setZoom] = useState<Zoom | null>(null)

  return (
    <div className="page">
      <section className="hero-band" style={{ paddingBottom: 'var(--spacing-xl)' }}>
        <div className="container">
          <h1 className="page-title">{pick(UI.digitalTitle)}</h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3">
            {WORKS.map((work) => (
              <Reveal key={work.slug}>
                <article className="card">
                  {work.gallery?.length ? (
                    <Link className="work-card-preview" to={`/digital/${work.slug}`} aria-label={pick(work.title)}>
                      <PlaceholderFigure label={pick(work.imageLabel)} src={work.image} />
                    </Link>
                  ) : (
                    <PlaceholderFigure
                      label={pick(work.imageLabel)}
                      src={work.image}
                      zoomable
                      onClick={() => setZoom({ src: work.image, label: pick(work.imageLabel) })}
                    />
                  )}
                  <div className="card__body">
                    <div className="card__meta">
                      <span className="tag">{pick(work.programme)}</span>
                    </div>
                    <h3 className="card__title">
                      <Link to={`/digital/${work.slug}`}>{pick(work.title)}</Link>
                    </h3>
                    <div className="card__role">
                      {pick(work.role)} · {pick(work.date)}
                      {work.award ? ` · ${pick(work.award)}` : ''}
                    </div>
                    <p className="card__teaser">{pick(work.summary)}</p>
                    {work.links && work.links.length > 0 ? (
                      <div className="card__links">
                        {work.links.map((link) => (
                          <div className="work-link" key={link.href}>
                            <a
                              className="pub__link"
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {pick(link.label)} ↗
                            </a>
                            {link.note ? <span className="caption">{pick(link.note)}</span> : null}
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {zoom ? <Lightbox src={zoom.src} label={zoom.label} onClose={() => setZoom(null)} /> : null}
    </div>
  )
}
