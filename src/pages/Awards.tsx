import { useLang, UI } from '../i18n'
import { AWARDS } from '../data/content'
import { Reveal } from '../components/Reveal'

export function Awards() {
  const { pick } = useLang()

  return (
    <div className="page">
      <section className="hero-band" style={{ paddingBottom: 'var(--spacing-xl)' }}>
        <div className="container">
          <h1 className="page-title">{pick(UI.awardsHonors)}</h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="timeline">
            {AWARDS.map((award) => (
              <Reveal key={`${award.date.en}·${award.title.en}`}>
                <div className="timeline__item">
                  <div className="timeline__date">{pick(award.date)}</div>
                  <div>
                    <div className="timeline__title">{pick(award.title)}</div>
                    {award.org ? (
                      <div className="timeline__institution">{pick(award.org)}</div>
                    ) : null}
                    {award.note ? <div className="timeline__desc">{pick(award.note)}</div> : null}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
