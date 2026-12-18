import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang, UI } from '../i18n'
import { RESEARCH_PROJECTS, PUBLICATIONS } from '../data/content'
import { Reveal } from '../components/Reveal'
import { PlaceholderFigure } from '../components/PlaceholderFigure'
import { Lightbox } from '../components/Lightbox'
import { SectionHeading } from '../components/SectionHeading'

const FEATURED_PROJECTS = ['geographies-of-film-heritage', 'technological-change-film-media']

export function Research() {
  const { pick } = useLang()
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({})
  const [openProjects, setOpenProjects] = useState(false)
  const [zoom, setZoom] = useState<{ src: string; label: string } | null>(null)

  const featuredProjects = RESEARCH_PROJECTS.filter((p) => FEATURED_PROJECTS.includes(p.slug)).sort(
    (a, b) => FEATURED_PROJECTS.indexOf(a.slug) - FEATURED_PROJECTS.indexOf(b.slug),
  )
  const otherProjects = RESEARCH_PROJECTS.filter((p) => !FEATURED_PROJECTS.includes(p.slug))

  const allOpen = PUBLICATIONS.every((g) => openGroups[g.key])
  const toggleAll = () => {
    if (allOpen) {
      setOpenGroups({})
    } else {
      setOpenGroups(Object.fromEntries(PUBLICATIONS.map((g) => [g.key, true])))
    }
  }

  const countOf = (group: (typeof PUBLICATIONS)[number]) =>
    group.count ?? group.items.length + (group.papers?.length ?? 0) + (group.secondary?.items.length ?? 0)

  return (
    <div className="page">
      <section className="hero-band" style={{ paddingBottom: 'var(--spacing-xl)' }}>
        <div className="container">
          <h1 className="page-title">{pick(UI.researchTitle)}</h1>
          <p className="lead" style={{ maxWidth: '60ch', marginTop: 'var(--spacing-sm)' }}>
            {pick({
              en: 'Publications, conference activities and selected research projects across film heritage, art criticism and the digital humanities.',
              zh: '论文、学术会议与代表性研究项目，涵盖电影遗产、艺术批评与数字人文。',
            })}
          </p>
        </div>
      </section>

      {/* Publications — grouped by kind, newest first, no year filter */}
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHeading kicker={pick({ en: 'Publications', zh: '论文' })} title={pick(UI.publications)} />
          </Reveal>

          <Reveal>
            <div className="pub-toolbar">
              <span className="pub-toolbar__note">
                {pick({
                  en: `${PUBLICATIONS.reduce((n, g) => n + countOf(g), 0)} entries in ${PUBLICATIONS.length} sections`,
                  zh: `共 ${PUBLICATIONS.reduce((n, g) => n + countOf(g), 0)} 条，分为 ${PUBLICATIONS.length} 类`,
                })}
              </span>
              <button type="button" className="btn btn--secondary pub-toolbar__toggle" onClick={toggleAll}>
                {allOpen
                  ? pick({ en: 'Collapse all', zh: '全部收起' })
                  : pick({ en: 'Expand all', zh: '全部展开' })}
              </button>
            </div>
          </Reveal>

          {PUBLICATIONS.map((group) => {
            const isOpen = !!openGroups[group.key]
            const toggle = () =>
              setOpenGroups((prev) => ({ ...prev, [group.key]: !prev[group.key] }))

            return (
              <Reveal key={group.key} className="pub-group">
                <button
                  type="button"
                  className="pub-group__toggle"
                  aria-expanded={isOpen}
                  onClick={toggle}
                >
                  <span className="pub-group__label">{pick(group.label)}</span>
                  <span className="pub-group__count">{countOf(group)}</span>
                  <span className="pub-group__chevron" aria-hidden="true" />
                </button>

                {isOpen ? (
                  <div className="pub-group__body">
                    {group.items.length > 0 ? (
                      <div className="pub-list">
                        {group.items.map((item) => (
                          <div className="pub" key={item.text.en}>
                            <p className="pub__text">{pick(item.text)}</p>
                            <div className="pub__meta">
                              <span className="pub__venue">{pick(item.venue)}</span>
                              {item.note ? (
                                <span className="pub__note">
                                  {' · '}
                                  {pick(item.note)}
                                  {item.tooltip ? (
                                    <span
                                      className="info-tip"
                                      tabIndex={0}
                                      role="note"
                                      aria-label={`${pick(item.tooltip.title)}: ${pick(item.tooltip.body)}`}
                                    >
                                      <span className="info-tip__icon" aria-hidden="true">
                                        i
                                      </span>
                                      <span className="info-tip__pop" role="tooltip">
                                        <strong>{pick(item.tooltip.title)}</strong>
                                        <br />
                                        {pick(item.tooltip.body)}
                                      </span>
                                    </span>
                                  ) : null}
                                </span>
                              ) : null}
                            </div>
                            {item.links && item.links.length > 0 ? (
                              <div className="pub__links">
                                {item.links.map((link) => (
                                  <a
                                    key={link.href}
                                    className="pub__link"
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    {pick(link.label)}
                                  </a>
                                ))}
                              </div>
                            ) : null}
                            {item.abstract && item.abstract.length > 0 ? (
                              <details className="pub__more">
                                <summary className="pub__summary">{pick(UI.pubOverview)}</summary>
                                <div className="pub__abstract">
                                  {item.abstract.map((paragraph) => (
                                    <p key={paragraph.en}>{pick(paragraph)}</p>
                                  ))}
                                </div>
                              </details>
                            ) : null}
                          </div>
                        ))}
                      </div>
                    ) : null}

                    {/* Conference sub-section: papers first, then other presentations */}
                    {group.papers ? (
                      <div className="conf">
                        <h4 className="conf__heading">
                          {pick({ en: 'Selected Conference Presentations', zh: '代表性会议论文' })}
                        </h4>
                        <div className="conf__list">
                          {group.papers.map((paper) => (
                            <div className={`conf__item${paper.photo ? ' conf__item--with-photo' : ''}`} key={paper.name.en}>
                              <div className="conf__copy">
                                <h5 className="conf__name">{pick(paper.name)}</h5>
                                <div className="conf__date">{pick(paper.date)}</div>
                                {paper.paperTitle ? (
                                  <p className="conf__paper">{pick(paper.paperTitle)}</p>
                                ) : null}
                                {paper.acceptance ? (
                                  <p className="conf__acceptance">{pick(paper.acceptance)}</p>
                                ) : null}
                                <p className="conf__organiser">{pick(paper.organiser)}</p>
                                {paper.abstract && paper.abstract.length > 0 ? (
                                  <details className="pub__more">
                                    <summary className="pub__summary">{pick(UI.pubOverview)}</summary>
                                    <div className="pub__abstract">
                                      {paper.abstract.map((paragraph) => (
                                        <p key={paragraph.en}>{pick(paragraph)}</p>
                                      ))}
                                    </div>
                                  </details>
                                ) : null}
                              </div>
                              {paper.photo ? (
                                <div className="conf__photo">
                                  <PlaceholderFigure
                                    src={paper.photo.src}
                                    label={pick(paper.photo.caption)}
                                    caption={pick(paper.photo.caption)}
                                    zoomable
                                    onClick={() => {
                                      if (paper.photo) {
                                        setZoom({ src: paper.photo.src, label: pick(paper.photo.caption) })
                                      }
                                    }}
                                  />
                                </div>
                              ) : null}
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    {group.secondary ? (
                      <div className="conf conf--secondary">
                        <h4 className="conf__heading">{pick(group.secondary.label)}</h4>
                        <div className="conf__list">
                          {group.secondary.items.map((item) => (
                            <div className="conf__item" key={item.name.en}>
                              <h5 className="conf__name">{pick(item.name)}</h5>
                              <div className="conf__date">{pick(item.date)}</div>
                              {item.paperTitle ? (
                                <p className="conf__paper">{pick(item.paperTitle)}</p>
                              ) : null}
                              {item.acceptance ? (
                                <p className="conf__acceptance">{pick(item.acceptance)}</p>
                              ) : null}
                              <p className="conf__organiser">{pick(item.organiser)}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* Projects — newest first */}
      <section className="section band-subtle">
        <div className="container">
          <Reveal>
            <SectionHeading kicker={pick({ en: 'Projects', zh: '项目' })} title={pick(UI.researchProjects)} />
          </Reveal>

          <Reveal>
            <h3 className="projects-subhead">{pick({ en: 'Main Projects', zh: '主要项目' })}</h3>
          </Reveal>

          <div className="grid-2">
            {featuredProjects.map((project) => (
              <Reveal key={project.slug}>
                <article className="card">
                  <Link to={`/research/${project.slug}`} className="card__preview" aria-label={pick(project.title)}>
                    <PlaceholderFigure label={pick(project.imageLabel)} src={project.image} ratio="wide" fit={project.imageFull ? 'contain' : undefined} />
                  </Link>
                  <div className="card__body">
                    <div className="card__meta">
                      <span className="tag">{pick(project.type)}</span>
                    </div>
                    <h3 className="card__title">
                      <Link to={`/research/${project.slug}`}>{pick(project.title)}</Link>
                    </h3>
                    <div className="card__role">
                      {pick(project.role)} · {pick(project.period)}
                    </div>
                    <p className="card__teaser">{pick(project.summary)}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {otherProjects.length > 0 ? (
            <div className="pub-group projects-more">
              <button
                type="button"
                className="pub-group__toggle"
                aria-expanded={openProjects}
                onClick={() => setOpenProjects((v) => !v)}
              >
                <span className="pub-group__label">
                  {pick({ en: 'Other Research Projects', zh: '其他研究项目' })}
                </span>
                <span className="pub-group__count">{otherProjects.length}</span>
                <span className="pub-group__chevron" aria-hidden="true" />
              </button>
              {openProjects ? (
                <div className="pub-group__body">
                  <div className="grid-3">
                    {otherProjects.map((project) => (
                      <Reveal key={project.slug}>
                        <article className="card">
                          <Link
                            to={`/research/${project.slug}`}
                            className="card__preview"
                            aria-label={pick(project.title)}
                          >
                            <PlaceholderFigure label={pick(project.imageLabel)} src={project.image} ratio="wide" fit={project.imageFull ? 'contain' : undefined} />
                          </Link>
                          <div className="card__body">
                            <div className="card__meta">
                              <span className="tag">{pick(project.type)}</span>
                            </div>
                            <h3 className="card__title">
                              <Link to={`/research/${project.slug}`}>{pick(project.title)}</Link>
                            </h3>
                            <div className="card__role">
                              {pick(project.role)} · {pick(project.period)}
                            </div>
                            <p className="card__teaser">{pick(project.summary)}</p>
                          </div>
                        </article>
                      </Reveal>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>
      {zoom ? <Lightbox src={zoom.src} label={zoom.label} onClose={() => setZoom(null)} /> : null}
    </div>
  )
}
