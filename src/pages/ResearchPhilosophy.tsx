import type { ReactNode } from 'react'
import { useLang, UI } from '../i18n'
import { ESSAY, POEM, PHILOSOPHY, POEM_PHOTOS } from '../data/content'
import { Reveal } from '../components/Reveal'
import { PlaceholderFigure } from '../components/PlaceholderFigure'
import { BeyondCvGate } from '../components/BeyondCvGate'
import { LittleThings } from '../components/LittleThings'

/** Render `**bold**` and `*italic*` inline markers as real emphasis. */
function renderInline(text: string): ReactNode[] {
  const parts: ReactNode[] = []
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*)/g
  let last = 0
  let match: RegExpExecArray | null
  while ((match = regex.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index))
    const token = match[0]
    if (token.startsWith('**')) {
      parts.push(<strong key={match.index}>{token.slice(2, -2)}</strong>)
    } else {
      parts.push(<em key={match.index}>{token.slice(1, -1)}</em>)
    }
    last = match.index + token.length
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}

export function ResearchPhilosophy() {
  const { pick } = useLang()

  return (
    <BeyondCvGate>
    <div className="page">
      <section className="hero-band" style={{ paddingBottom: 'var(--spacing-xl)' }}>
        <div className="container">
          <h1 className="page-title">{pick(UI.philosophyTitle)}</h1>
          <div className="page-sections">
            <a className="page-sections__link" href="#research-journey">
              {pick({ en: 'Research Journey', zh: '研究历程' })}
            </a>
            <a className="page-sections__link" href="#research-philosophy">
              {pick({ en: 'Research Philosophy', zh: '研究理念' })}
            </a>
          </div>
        </div>
      </section>

      {/* Research Journey: epigraph, opening, four numbered parts */}
      <section className="section" id="research-journey">
        <div className="container container--narrow">
          <Reveal>
            <h2 className="section-title">{pick({ en: 'Research Journey', zh: '研究历程' })}</h2>
          </Reveal>
          <Reveal>
            <figure className="epigraph">
              <blockquote className="epigraph__quote">
                <p>{pick(ESSAY.epigraph.quote)}</p>
              </blockquote>
              <figcaption className="epigraph__source">
                {'— '}
                {pick(ESSAY.epigraph.source)}
              </figcaption>
            </figure>
          </Reveal>

          <div className="essay__opening">
            {ESSAY.opening.map((line) => (
              <Reveal key={line.en}>
                <p className="essay__lead">{pick(line)}</p>
              </Reveal>
            ))}
          </div>

          {ESSAY.parts.map((part) => (
            <article className="essay__part" key={part.num}>
              <Reveal>
                <h2 className="essay__heading">
                  <span className="essay__num">{part.num}</span>
                  <span className="essay__heading-text">{pick(part.title)}</span>
                </h2>
              </Reveal>
              <Reveal>
                <div className="essay__body">
                  {part.paragraphs.map((paragraph) => (
                    <p key={paragraph.en}>{renderInline(pick(paragraph))}</p>
                  ))}
                </div>
              </Reveal>
              {part.closing ? (
                <Reveal>
                  <div className="essay__closing">
                    {part.closing.map((line) => (
                      <p key={line.en}>{pick(line)}</p>
                    ))}
                  </div>
                </Reveal>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      {/* Research Philosophy: the poem, the three photographs, the reflection */}
      <section className="section band-subtle" id="research-philosophy">
        <div className="container container--narrow">
          <Reveal>
            <h2 className="section-title" style={{ marginBottom: 'var(--spacing-lg)' }}>
              {pick({ en: 'Research Philosophy', zh: '研究理念' })}
            </h2>
          </Reveal>

          <Reveal>
            <article className="poem">
              <div className="poem__zh">
                <h3 className="poem__title">{POEM.title.zh}</h3>
                <div className="poem__byline">{POEM.byline.zh}</div>
              </div>

              <div className="poem__en">
                <h3 className="poem__title-en">{POEM.title.en}</h3>
                <div className="poem__byline poem__byline--italic">{POEM.byline.en}</div>
              </div>

              <div className="poem__stanzas">
                {POEM.lines.map((line) => (
                  <p className="poem__line poem__line--zh" key={line}>
                    {line}
                  </p>
                ))}
              </div>

              <div className="poem__stanzas">
                {POEM.translation.map((line) => (
                  <p className="poem__line poem__line--en" key={line}>
                    {line}
                  </p>
                ))}
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Beyond the Frame: three photographs with the author's readings */}
      <section className="section">
        <div className="container container--narrow">
          <Reveal>
            <h3 className="section-subtitle">{pick(PHILOSOPHY.beyondTitle)}</h3>
          </Reveal>
          <Reveal>
            <p className="lead" style={{ maxWidth: '62ch', marginTop: 'var(--spacing-sm)' }}>
              {pick(PHILOSOPHY.photoNote)}
            </p>
          </Reveal>

          {POEM_PHOTOS.map((photo, index) => (
            <Reveal key={photo.num}>
              <div
                className="poem-photo"
                style={{ marginTop: index === 0 ? 'var(--spacing-xl)' : 'var(--spacing-xxl)' }}
              >
                <PlaceholderFigure
                  label={pick(photo.title)}
                  src={photo.image || undefined}
                />
                <div className="poem-photo__text">
                  <div className="poem-photo__title">
                    <span className="poem-photo__num">{photo.num}</span>
                    <span>{pick(photo.title)}</span>
                  </div>
                  <p className="poem-photo__caption">{pick(photo.caption)}</p>
                </div>
              </div>
            </Reveal>
          ))}

          <Reveal>
            <p className="poem-photo__coda">{pick(PHILOSOPHY.photoCoda)}</p>
          </Reveal>
        </div>
      </section>

      {/* The reflection that closes the page */}
      <section className="section band-subtle">
        <div className="container container--narrow">
          <Reveal>
            <p className="reflection__lead">{pick(PHILOSOPHY.reflection.lead)}</p>
          </Reveal>
          <Reveal>
            <div className="reflection__body">
              {PHILOSOPHY.reflection.paragraphs.map((paragraph) => (
                <p key={paragraph.en}>{pick(paragraph)}</p>
              ))}
            </div>
          </Reveal>
          <Reveal>
            <p className="reflection__closing">{pick(PHILOSOPHY.reflection.closing)}</p>
          </Reveal>
        </div>
      </section>
      <LittleThings />
    </div>
    </BeyondCvGate>
  )
}
