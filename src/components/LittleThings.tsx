import { useEffect, useRef, useState } from 'react'
import { LITTLE_STORIES } from '../data/littleStories'

export function LittleThings() {
  const [view, setView] = useState<'intro' | 'story'>('intro')
  const [current, setCurrent] = useState<number | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const sectionHeading = useRef<HTMLHeadingElement>(null)
  const story = current === null ? null : LITTLE_STORIES[current]

  useEffect(() => {
    if (view === 'story') heading.current?.focus()
    else if (current !== null) sectionHeading.current?.focus()
  }, [view, current])

  function showStory(index: number) {
    setCurrent(index)
    setView('story')
  }

  return (
    <section className="section little-things" id="little-things" aria-labelledby="little-things-title" lang="en">
      <div className="container container--narrow">
        <h2 className="section-title" id="little-things-title" ref={sectionHeading} tabIndex={-1}>Little Things About Me</h2>

        {view === 'story' && story && current !== null ? (
          <article className="little-things__content">
            <p className="caption">Story {current + 1} of {LITTLE_STORIES.length}</p>
            <h3 className="section-subtitle" ref={heading} tabIndex={-1}>{story.title}</h3>
            <div className="text-block little-things__body">
              {story.paragraphs.map((paragraph) => <p className="teaser" key={paragraph}>{paragraph}</p>)}
            </div>
            <nav className="little-things__actions" aria-label="Story navigation">
              <button className="btn btn--secondary" type="button" onClick={() => showStory((current + LITTLE_STORIES.length - 1) % LITTLE_STORIES.length)}>← Previous Story</button>
              <button className="btn btn--secondary" type="button" onClick={() => showStory((current + 1) % LITTLE_STORIES.length)}>Next Story →</button>
            </nav>
            <div className="little-things__actions">
              <button className="btn btn--secondary" type="button" onClick={() => setView('intro')}>Back to Stories</button>
            </div>
          </article>
        ) : (
          <div className="little-things__content">
            <ol className="little-things__list little-things__list--intro" aria-label="Story titles">
              {LITTLE_STORIES.map((item, index) => (
                <li key={item.title}>
                  <button type="button" className="btn btn--secondary" onClick={() => showStory(index)}>
                    {index + 1}. {item.title}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  )
}
