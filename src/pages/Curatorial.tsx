import { useLang, UI } from '../i18n'
import { CURATORIAL_PROJECTS } from '../data/content'
import { Reveal } from '../components/Reveal'
import { PlaceholderFigure } from '../components/PlaceholderFigure'

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="caption">{label}</div>
      <div className="teaser">{value}</div>
    </div>
  )
}

export function Curatorial() {
  const { pick } = useLang()

  return (
    <div className="page">
      <section className="hero-band" style={{ paddingBottom: 'var(--spacing-xl)' }}>
        <div className="container">
          <h1 className="page-title">{pick(UI.curatorialTitle)}</h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {CURATORIAL_PROJECTS.map((project, i) => {
            const image = (
              <PlaceholderFigure label={pick(project.imageLabel)} src={project.image} ratio="wide" />
            )
            const text = (
              <div className="text-block">
                <h2 className="section-title">{pick(project.title)}</h2>
                <div
                  className="grid-2"
                  style={{ marginTop: 'var(--spacing-sm)', gap: 'var(--spacing-sm)' }}
                >
                  <Meta label={pick(UI.curRole)} value={pick(project.role)} />
                  <Meta label={pick(UI.curPeriod)} value={pick(project.period)} />
                  {project.award ? <Meta label={pick(UI.curAward)} value={pick(project.award)} /> : null}
                  {project.host ? <Meta label={pick(UI.curHost)} value={pick(project.host)} /> : null}
                </div>
                <div className="text-block">
                  {project.body.map((paragraph) => (
                    <p className="teaser" key={paragraph.en}>
                      {pick(paragraph)}
                    </p>
                  ))}
                </div>
                {project.links && project.links.length > 0 ? (
                  <div className="pub__links">
                    {project.links.map((link) => (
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
            )

            return (
              <Reveal key={project.slug}>
                <div className="split" style={{ marginBottom: 'var(--spacing-xl)' }}>
                  {i % 2 === 0 ? (
                    <>
                      <div>{image}</div>
                      <div>{text}</div>
                    </>
                  ) : (
                    <>
                      <div>{text}</div>
                      <div>{image}</div>
                    </>
                  )}
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>
    </div>
  )
}
