import { useLang, UI } from '../i18n'
import { BIO, RESEARCH_INTERESTS, SITE_IMAGES } from '../data/content'
import { Reveal } from '../components/Reveal'
import { PlaceholderFigure } from '../components/PlaceholderFigure'
import { SectionHeading } from '../components/SectionHeading'
import { EducationTimeline } from '../components/EducationTimeline'

/**
 * Homepage. This is the whole "about" page: personal introduction, education
 * and research interests. The separate About page was merged here on request,
 * so the homepage is the single overview page.
 */
export function Home() {
  const { lang, pick } = useLang()

  return (
    <div className="page">
      {/* Personal introduction */}
      <section className="section">
        <div className="container">
          <div className="split split--top split--about">
            <Reveal>
              <div className="text-block">
                <h2 className="section-title" style={{ marginBottom: 0 }}>
                  {pick(UI.aboutMe)}
                </h2>
                {BIO.paragraphs.map((paragraph) => (
                  <p className="teaser" key={paragraph.en}>
                    {pick(paragraph)}
                  </p>
                ))}
              </div>
            </Reveal>
            <div className="split__aside">
              <Reveal>
                <PlaceholderFigure
                  label={lang === 'en' ? 'Portrait / research field' : '个人照片 / 研究现场'}
                  src={SITE_IMAGES.portrait || undefined}
                  ratio="portrait"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="section band-subtle">
        <div className="container">
          <Reveal>
            <SectionHeading kicker="01" title={pick(UI.aboutEducation)} />
          </Reveal>
          <EducationTimeline />
        </div>
      </section>

      {/* Research interests */}
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHeading kicker="02" title={pick(UI.aboutInterests)} />
          </Reveal>
          <div className="grid-2">
            {RESEARCH_INTERESTS.map((interest) => (
              <Reveal key={interest.num}>
                <div className="feature">
                  <div className="feature__disc">{interest.num}</div>
                  <div className="feature__title">{pick(interest.title)}</div>
                  <p className="feature__body">{pick(interest.body)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
