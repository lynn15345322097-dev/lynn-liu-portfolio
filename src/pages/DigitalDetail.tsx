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
          <div className={work.gallery?.length ? 'work-showcase' : undefined}>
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
                      <div className="work-link" key={link.href}>
                        <a
                          className={work.gallery?.length ? 'btn btn--primary' : 'pub__link'}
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
            </Reveal>
            {work.gallery?.length ? (
              <Reveal className="work-showcase__cover">
                <PlaceholderFigure
                  label={pick(work.imageLabel)}
                  src={work.image}
                  ratio="wide"
                  caption={work.imageCaption ? pick(work.imageCaption) : undefined}
                  zoomable
                  onClick={() => setZoom({ src: work.image, label: pick(work.imageLabel) })}
                />
              </Reveal>
            ) : null}
          </div>

          {work.sections?.length ? (
            <section className="work-story" aria-label={pick({ en: 'About the creative process', zh: '创作过程' })}>
              {work.sections.map((section) => (
                <Reveal key={section.title.en}>
                  <article className="work-story__item">
                    <h2 className="section-subtitle">{pick(section.title)}</h2>
                    <p className="teaser">{pick(section.body)}</p>
                  </article>
                </Reveal>
              ))}
            </section>
          ) : null}

          {work.gallery?.length ? (
            <section className="work-gallery" aria-labelledby="work-gallery-title">
              <Reveal>
                <h2 className="section-subtitle" id="work-gallery-title">
                  {pick(work.galleryTitle ?? { en: 'Interface & Interaction', zh: '界面与交互' })}
                </h2>
                <p className="caption work-gallery__hint">
                  {pick({ en: 'Select an image to view it in full.', zh: '点击图片，查看完整界面。' })}
                </p>
              </Reveal>
              <div className="work-gallery__grid">
                {work.gallery.map((item, index) => (
                  <Reveal key={item.src}>
                    <article className="work-gallery__item">
                      <h3 className="work-gallery__title">
                        <span className="work-gallery__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                        {pick(item.title)}
                      </h3>
                      <PlaceholderFigure
                        src={item.src}
                        label={pick(item.title)}
                        caption={pick(item.caption)}
                        ratio="wide"
                        zoomable
                        onClick={() => setZoom({ src: item.src, label: pick(item.title) })}
                      />
                    </article>
                  </Reveal>
                ))}
              </div>
            </section>
          ) : null}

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

          {!work.gallery?.length ? (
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
          ) : null}

          {work.references?.length ? (
            <div className="work-references">
              <h2 className="section-subtitle">{pick({ en: 'Heritage references', zh: '遗产背景资料' })}</h2>
              <ul>
                {work.references.map((reference) => (
                  <li key={reference.href}>
                    <a className="pub__link" href={reference.href} target="_blank" rel="noopener noreferrer">
                      {pick(reference.label)} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      {zoom ? <Lightbox src={zoom.src} label={zoom.label} onClose={() => setZoom(null)} /> : null}
    </div>
  )
}
