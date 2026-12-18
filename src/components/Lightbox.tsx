import { useEffect } from 'react'
import { asset } from '../lib/asset'

interface LightboxProps {
  /** Real image URL to enlarge, if one exists. */
  src?: string
  label: string
  onClose: () => void
}

/**
 * Full-screen viewer. Shows the enlarged image when `src` is set, otherwise a
 * labelled placeholder so the zoom interaction remains testable before assets
 * are added.
 */
export function Lightbox({ src, label, onClose }: LightboxProps) {
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true" aria-label={label}>
      <button className="lightbox__close" onClick={onClose} aria-label="Close">
        ×
      </button>
      {src ? (
        <img src={asset(src)} alt={label} />
      ) : (
        <div
          className="figure__placeholder"
          style={{ position: 'static', width: 'min(640px, 80vw)', aspectRatio: '4 / 3', border: 'var(--border)' }}
        >
          <span className="glyph" aria-hidden="true">
            ▦
          </span>
          <span className="label">{label}</span>
        </div>
      )}
    </div>
  )
}
