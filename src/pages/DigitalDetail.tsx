import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useLang, UI } from '../i18n'
import { getWork } from '../data/content'
import { Reveal } from '../components/Reveal'
import { PlaceholderFigure } from '../components/PlaceholderFigure'
import { Lightbox } from '../components/Lightbox'
import { NotFound } from './NotFound'

export function DigitalDetail() {
  const { slug } = useParams()
  const { pick } = useLang()
  const [zoom, setZoom] = useState<{ src?: string; label: string } | null>(null)

  const work = slug ? getWork(slug) : undefined
  if (!work) {
    return <NotFound />
  }

  const details = [
    { label: pick(UI.wdProgramme), value: pick(work.programme) },
    { label: pick(UI.wdRole), value: pick(work.role) },
    { label: pick(UI.wdDate), value: pick(work.date) },
    ...(work.venue ? [{ label: pick(UI.wdVenue), value: pick(work.venue) }] : []),
    ...(work.award ? [{ label: pick(UI.wdAward), value: pick(work.award) }] : []),
  ]

  return (
    <div className="page">
      <section className="hero-band" style={{ paddingBottom: 'var(--spacing-lg)' }}>
        <div className="container">
          <Link to="/digital" className="btn btn--secondary" style={{ marginBottom: 'var(--spacing-md)' }}>
            ← {pick(UI.back)}
          </Link>
          <div className="card__meta" style={{ marginBottom: 'var(--spacing-xs)' }}>
            <span className="tag">{pick(work.programme)}</span>
            <span>{pick(work.date)}</span>
          </div>
          <h1 className="page-title">{pick(work.title)}</h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div>
              <h2 className="section-subtitle">{pick(UI.wdOverview)}</h2>
              <div className="text-block" style={{ marginTop: 'var(--spacing-md)' }}>
                {work.body.map((paragraph) => (
                  <p className="teaser" key={paragraph.en} style={{ maxWidth: '70ch' }}>
                    {pick(paragraph)}
                  </p>
                ))}
              </div>
              {work.links && work.links.length > 0 ? (
                <div className="pub__links" style={{ marginTop: 'var(--spacing-md)' }}>
                  {work.links.map((link) => (
                    <a
                      key={link.href}
                      className="pub__link"
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {pick(link.label)} ↗
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          </Reveal>

          <div className="text-block" style={{ marginTop: 'var(--spacing-xl)' }}>
            <h2 className="section-subtitle">{pick(UI.wdDetails)}</h2>
            <div className="detail-rows">
              {details.map((row) => (
                <div className="row" key={row.label}>
                  <span className="row__label">{row.label}</span>
                  <span className="row__meta">{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          <Reveal>
            <div style={{ marginTop: 'var(--spacing-xl)' }}>
              <PlaceholderFigure
                label={pick(work.imageLabel)}
                src={work.image}
                ratio="wide"
                zoomable
                onClick={() => setZoom({ src: work.image, label: pick(work.imageLabel) })}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {zoom ? <Lightbox src={zoom.src} label={zoom.label} onClose={() => setZoom(null)} /> : null}
    </div>
  )
}
