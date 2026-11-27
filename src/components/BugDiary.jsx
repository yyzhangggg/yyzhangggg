import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLanguage } from '../i18n/Language'

/**
 * Ladybug button that opens a "Bug Diary" for a project:
 * a modal of flip cards — question on the front, the story on the back.
 *
 * entries: [{ q: 'short question', a: 'what happened / how it was solved' }]
 */
export default function BugDiary({ project, entries }) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [flipped, setFlipped] = useState({})
  // idle → leaving (crawls off) → away (hidden while modal is open) → returning (comes back, flutters) → idle
  const [phase, setPhase] = useState('idle')
  const closeRef = useRef(null)
  const triggerRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') closeDiary() }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
      triggerRef.current?.focus()
    }
  }, [open])

  const toggle = (i) => setFlipped((f) => ({ ...f, [i]: !f[i] }))
  const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  function openDiary() {
    if (phase === 'leaving') return
    setFlipped({})
    if (reducedMotion()) { setPhase('away'); setOpen(true); return }
    setPhase('leaving')
  }

  function closeDiary() {
    setOpen(false)
    setPhase(reducedMotion() ? 'idle' : 'returning')
  }

  function onBugAnimationEnd() {
    if (phase === 'leaving') { setPhase('away'); setOpen(true) }
    else if (phase === 'returning') setPhase('idle')
  }
  const label = `${t('Bug Diary')} · ${project}`

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="bug-trigger"
        aria-label={label}
        title={t('Bug Diary')}
        onClick={openDiary}
      >
        <span aria-hidden="true" className={`bug-icon is-${phase}`} onAnimationEnd={onBugAnimationEnd}>🐞</span>
      </button>

      {open && createPortal(
        <div className="bug-overlay" onClick={closeDiary}>
          <div
            className="bug-modal"
            role="dialog"
            aria-modal="true"
            aria-label={label}
            onClick={(e) => e.stopPropagation()}
          >
            <header className="bug-head">
              <h3>{label}</h3>
              <button ref={closeRef} type="button" className="bug-close" aria-label={t('Close')} onClick={closeDiary}>×</button>
            </header>
            <p className="bug-hint">{t('Tap a card to flip it.')}</p>
            <ul className="bug-grid">
              {entries.map((e, i) => (
                <li key={e.q}>
                  <button
                    type="button"
                    className={`bug-card${flipped[i] ? ' is-flipped' : ''}`}
                    aria-pressed={!!flipped[i]}
                    onClick={() => toggle(i)}
                  >
                    <span className="bug-face bug-front">
                      <span className="bug-num">{String(i + 1).padStart(2, '0')}{e.story && <span className="bug-tag">{t('Fun story')}</span>}</span>
                      <span className="bug-q">{t(e.q)}</span>
                    </span>
                    <span className="bug-face bug-back">{t(e.a)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>,
        document.body,
      )}
    </>
  )
}
