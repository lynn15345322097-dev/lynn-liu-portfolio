import type { KeyboardEvent } from 'react'
import { asset } from '../lib/asset'

interface PlaceholderFigureProps {
  label: string
  /** Real image URL. When absent, a clearly-marked placeholder is rendered. */
  src?: string
  ratio?: 'ratio' | 'wide' | 'portrait'
  zoomable?: boolean
  onClick?: () => void
  caption?: string
  fit?: 'cover' | 'contain'
}

/**
 * Image slot with a uniform aspect ratio. Every missing image is rendered as a
 * labelled placeholder so the layout is complete and the empty slot is obvious
 * for later replacement.
 */
export function PlaceholderFigure({
  label,
  src,
  ratio = 'ratio',
  zoomable = false,
  onClick,
  caption,
  fit,
}: PlaceholderFigureProps) {
  const ratioClass =
    ratio === 'wide' ? 'figure--ratio-wide' : ratio === 'portrait' ? 'figure--ratio-portrait' : 'figure--ratio'
  const className = `figure ${ratioClass}${zoomable ? ' figure--zoomable' : ''}`

  const handleKeyDown = (e: KeyboardEvent) => {
    if (zoomable && onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault()
      onClick()
    }
  }

  return (
    <figure style={{ margin: 0 }}>
      <div
        className={className}
        onClick={onClick}
        role={zoomable ? 'button' : undefined}
        tabIndex={zoomable ? 0 : undefined}
        onKeyDown={handleKeyDown}
        aria-label={zoomable ? `Enlarge: ${label}` : undefined}
      >
        {src ? (
          <img src={asset(src)} alt={label} loading="lazy" style={fit ? { objectFit: fit } : undefined} />
        ) : (
          <div className="figure__placeholder">
            <span className="glyph" aria-hidden="true">
              ▦
            </span>
            <span className="label">{label}</span>
          </div>
        )}
      </div>
      {caption ? <figcaption className="figure__caption">{caption}</figcaption> : null}
    </figure>
  )
}
