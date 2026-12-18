import { Link } from 'react-router-dom'
import { useLang } from '../i18n'

export function NotFound() {
  const { pick } = useLang()

  return (
    <section className="section" style={{ minHeight: '50vh' }}>
      <div className="container">
        <span className="kicker">404</span>
        <h1 className="page-title" style={{ marginTop: 'var(--spacing-xs)' }}>
          {pick({ en: 'Page not found', zh: '页面未找到' })}
        </h1>
        <p className="lead" style={{ maxWidth: '50ch', marginTop: 'var(--spacing-sm)' }}>
          {pick({
            en: 'The page you are looking for does not exist or has moved.',
            zh: '你访问的页面不存在或已被移动。',
          })}
        </p>
        <div className="btn-row" style={{ marginTop: 'var(--spacing-md)' }}>
          <Link to="/" className="btn btn--primary">
            {pick({ en: 'Back to home', zh: '返回首页' })}
          </Link>
        </div>
      </div>
    </section>
  )
}
