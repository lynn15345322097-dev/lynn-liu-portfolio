import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useLang } from '../i18n'

export function BeyondCvGate({ children }: { children: ReactNode }) {
  const { pick } = useLang()
  const [stage, setStage] = useState<'entry' | 'welcome' | 'open'>('entry')
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (stage !== 'welcome') return
    dialog.current?.showModal()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previousOverflow }
  }, [stage])

  if (stage === 'open') return <>{children}</>

  function enter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    event.currentTarget.reset()
    setStage('welcome')
  }

  return (
    <section className="section beyond-gate">
      <div className="container container--narrow">
        <h1 className="kicker">Beyond the CV</h1>
        <p className="lead">{pick({ en: 'A little curiosity is the only key you need.', zh: '一点好奇心，就是你需要的全部钥匙。' })}</p>
        <form className="beyond-gate__form" onSubmit={enter}>
          <label htmlFor="beyond-password">{pick({ en: 'Password', zh: '密码' })}</label>
          <input id="beyond-password" type="password" required autoComplete="off" />
          <button type="submit" className="btn btn--primary">{pick({ en: 'Enter', zh: '进入' })} ↗</button>
        </form>
      </div>
      {stage === 'welcome' ? (
        <dialog
          ref={dialog}
          className="beyond-welcome"
          aria-labelledby="beyond-welcome-title"
          aria-describedby="beyond-welcome-message"
          onCancel={(event) => { event.preventDefault(); setStage('open') }}
        >
          <h2 className="section-title" id="beyond-welcome-title">Congratulations!</h2>
          <p className="lead">{pick({ en: 'You made it.', zh: '你进来了。' })}</p>
          <p id="beyond-welcome-message">
            {pick({
              en: 'That wasn’t so hard, right? If you’d like to get to know me, my door is always open.',
              zh: '也没那么难，对吧？如果你想了解我，我的门始终敞开。',
            })}
          </p>
          <button className="btn btn--primary" autoFocus onClick={() => setStage('open')}>
            {pick({ en: 'Come on in', zh: '进来看看' })} ↗
          </button>
        </dialog>
      ) : null}
    </section>
  )
}
