import { useLang } from '../i18n'
import { EDUCATION } from '../data/content'
import { Reveal } from './Reveal'

/**
 * Education timeline. Renders the degrees, institutions and details from
 * `EDUCATION`; details with an `href` link out to the source page.
 */
export function EducationTimeline() {
  const { pick } = useLang()

  return (
    <div className="timeline">
      {EDUCATION.map((item) => (
        <Reveal key={item.institution.en}>
          <div className="timeline__item">
            <div className="timeline__date">{pick(item.period)}</div>
            <div>
              <div className="timeline__title">{pick(item.title)}</div>
              <div className="timeline__institution">{pick(item.institution)}</div>
              {item.details && item.details.length > 0 ? (
                <ul className="timeline__details">
                  {item.details.map((detail) => {
                    const text = 'href' in detail ? detail.text : detail
                    return (
                      <li key={text.en}>
                        {pick(text)}
                        {'href' in detail ? (
                          <>
                            {' '}
                            <a
                              className="timeline__link"
                              href={detail.href}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {pick({ en: 'Details', zh: '详情' })}
                            </a>
                          </>
                        ) : null}
                      </li>
                    )
                  })}
                </ul>
              ) : null}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  )
}
