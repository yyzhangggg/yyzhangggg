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
  const closeRef = useRef(null)
  const triggerRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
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
  const label = `${t('Bug Diary')} · ${project}`

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="bug-trigger"
        aria-label={label}
        title={t('Bug Diary')}
        onClick={() => { setFlipped({}); setOpen(true) }}
      >
        <span aria-hidden="true">🐞</span>
      </button>

      {open && createPortal(
        <div className="bug-overlay" onClick={() => setOpen(false)}>
          <div
            className="bug-modal"
            role="dialog"
            aria-modal="true"
            aria-label={label}
            onClick={(e) => e.stopPropagation()}
          >
            <header className="bug-head">
              <h3>{label}</h3>
              <button ref={closeRef} type="button" className="bug-close" aria-label={t('Close')} onClick={() => setOpen(false)}>×</button>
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
                      <span className="bug-num">{String(i + 1).padStart(2, '0')}</span>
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
