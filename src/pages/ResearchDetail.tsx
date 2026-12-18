import { Link, useParams } from 'react-router-dom'
import { useLang, UI } from '../i18n'
import { getResearchProject } from '../data/content'
import { Reveal } from '../components/Reveal'
import { PlaceholderFigure } from '../components/PlaceholderFigure'
import { NotFound } from './NotFound'

export function ResearchDetail() {
  const { slug } = useParams()
  const { pick } = useLang()
  const project = slug ? getResearchProject(slug) : undefined

  if (!project) {
    return <NotFound />
  }

  const details = [
    { label: pick(UI.rdRole), value: pick(project.role) },
    { label: pick(UI.rdPeriod), value: pick(project.period) },
    ...(project.funder ? [{ label: pick(UI.rdFunder), value: pick(project.funder) }] : []),
  ]

  return (
    <div className="page">
      <section className="hero-band" style={{ paddingBottom: 'var(--spacing-lg)' }}>
        <div className="container">
          <Link to="/research" className="btn btn--secondary" style={{ marginBottom: 'var(--spacing-md)' }}>
            ← {pick(UI.back)}
          </Link>
          <div className="card__meta" style={{ marginBottom: 'var(--spacing-xs)' }}>
            <span className="tag">{pick(project.type)}</span>
            <span>{pick(project.period)}</span>
          </div>
          <h1 className="page-title">{pick(project.title)}</h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div>
              <h2 className="section-subtitle">{pick(UI.rdOverview)}</h2>
              <div className="text-block" style={{ marginTop: 'var(--spacing-md)' }}>
                {project.body.map((paragraph) => (
                  <p className="teaser" key={paragraph.en} style={{ maxWidth: '70ch' }}>
                    {pick(paragraph)}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="text-block" style={{ marginTop: 'var(--spacing-xl)' }}>
            <h2 className="section-subtitle">{pick(UI.rdDetails)}</h2>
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
              <PlaceholderFigure label={pick(project.imageLabel)} src={project.image} ratio="wide" />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
