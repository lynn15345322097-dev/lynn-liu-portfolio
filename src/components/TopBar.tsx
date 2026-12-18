import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useLang, UI } from '../i18n'

const NAV_ITEMS: { to: string; label: keyof typeof UI }[] = [
  { to: '/research', label: 'navResearch' },
  { to: '/digital', label: 'navDigital' },
  { to: '/curatorial', label: 'navCuratorial' },
  { to: '/awards', label: 'navAwards' },
  { to: '/research-philosophy', label: 'navPhilosophy' },
]

export function TopBar() {
  const { lang, setLang, pick } = useLang()
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleLang = () => setLang(lang === 'en' ? 'zh' : 'en')
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="topbar">
      <div className="topbar__inner">
        <Link to="/" className="wordmark" onClick={closeMenu}>
          {pick(UI.name)}
        </Link>

        <nav className="topbar__nav" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-link${isActive ? ' nav-link--active' : ''}`}
            >
              {pick(UI[item.label])}
            </NavLink>
          ))}
        </nav>

        <div className="topbar__actions">
          <button className="lang-toggle" onClick={toggleLang} aria-label="Toggle language">
            {lang === 'en' ? '中文' : 'EN'}
          </button>
          <button
            className="nav-toggler"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`mobile-menu${menuOpen ? ' mobile-menu--open' : ''}`}>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `nav-link${isActive ? ' nav-link--active' : ''}`}
            onClick={closeMenu}
          >
            {pick(UI[item.label])}
          </NavLink>
        ))}
      </div>
    </header>
  )
}
