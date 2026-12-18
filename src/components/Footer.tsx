import { Link } from 'react-router-dom'
import { useLang, UI } from '../i18n'

export function Footer() {
  const { pick } = useLang()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="footer__brand">{pick(UI.name)}</div>
            <p className="footer__tagline">{pick(UI.tagline)}</p>
          </div>

          <div>
            <div className="footer__col-heading">{pick(UI.footerExplore)}</div>
            <ul className="footer__links">
              <li>
                <Link to="/research">{pick(UI.navResearch)}</Link>
              </li>
              <li>
                <Link to="/digital">{pick(UI.navDigital)}</Link>
              </li>
              <li>
                <Link to="/curatorial">{pick(UI.navCuratorial)}</Link>
              </li>
              <li>
                <Link to="/awards">{pick(UI.navAwards)}</Link>
              </li>
              <li>
                <Link to="/research-philosophy">{pick(UI.navPhilosophy)}</Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer__col-heading">{pick(UI.footerConnect)}</div>
            <ul className="footer__links">
              <li>
                <a href="mailto:lynn15345322097@gmail.com">Email</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__notice">
          <span className="footer__notice-badge">{pick(UI.footerStatusBadge)}</span>
          <span className="footer__notice-text">{pick(UI.footerStatus)}</span>
        </div>

        <div className="footer__bottom">{pick(UI.copyright)}</div>
      </div>
    </footer>
  )
}
