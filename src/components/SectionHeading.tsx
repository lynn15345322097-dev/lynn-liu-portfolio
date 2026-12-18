interface SectionHeadingProps {
  kicker: string
  title: string
}

export function SectionHeading({ kicker, title }: SectionHeadingProps) {
  return (
    <div style={{ marginBottom: 'var(--spacing-lg)' }}>
      <span className="kicker">{kicker}</span>
      <h2 className="section-title" style={{ marginTop: 'var(--spacing-xs)' }}>
        {title}
      </h2>
    </div>
  )
}
