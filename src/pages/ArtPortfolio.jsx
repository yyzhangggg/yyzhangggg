import { useLanguage } from '../i18n/Language'
import { useEffect, useMemo, useRef, useState } from 'react'
import { social } from '../content/site'
import { writing, writingExcerpt, writingFile } from '../content/writing'
import { asset } from '../utils/assetPath'
import { leopardTile } from '../utils/leopard'
import useImageFolder from '../hooks/useImageFolder'
import Lightbox from '../components/Lightbox'
import SocialLinks from '../components/SocialLinks'
import '../styles/pages.css'
import '../styles/art.css'

function WritingModal({ onClose }) {
  const { t } = useLanguage()
  const closeRef = useRef(null)

  useEffect(() => {
    const opener = document.activeElement
    const prevOverflow = document.body.style.overflow
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
      opener?.focus?.()
    }
  }, [])

  return (
    <div className="art-modal-backdrop" onClick={onClose}>
      <article className="art-modal" role="dialog" aria-modal="true" aria-label={t("Creative Writing")} onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} type="button" className="art-modal-close" onClick={onClose} aria-label={t("Close")}>×</button>
        <h2>{t("Creative Writing")}</h2>
        <div className="art-modal-text" lang="en">
          {writing.map((para, i) => <p key={i}>{para}</p>)}
        </div>
        <a className="art-btn" href={asset(writingFile)} download>{t("Download .docx")}</a>
      </article>
    </div>
  )
}

export default function ArtPortfolio() {
  const { language, t } = useLanguage()
  const { images, loading } = useImageFolder('painting')
  const [open, setOpen] = useState(null)
  const [reading, setReading] = useState(false)

  const leopard = useMemo(() => leopardTile({ seed: 11 }), [])
  const leopardDark = useMemo(
    () => leopardTile({ seed: 23, base: '#2b1820', center: '#5a2c3c', ring: '#ff5c9d', size: 220 }),
    [],
  )

  return (
    <div className="pg art-root" style={{ '--leopard': leopard, '--leopard-dark': leopardDark }}>
      {/* Hero */}
      <header className="art-hero">
        <div className="art-hero-card">
          <p className="art-eyebrow">{t("Portfolio · Painting & Writing")}</p>
          <h1>{language === 'en' ? <><span className="art-title-initial">A</span>rt{' '}<span className="art-title-initial">G</span>allery</> : t('Art Gallery')}</h1>
          <p className="art-lede">
            {t("Oil, acrylic, pastel and watercolour. I admire Impressionism and add my own touches to it — rather than replicating real scenes, I prefer to paint dreamlike landscapes.")}
          </p>
          <SocialLinks page="art" className="art-social" />
        </div>
      </header>

      {/* The wall */}
      <section className="art-section">
        <div className="art-section-head">
          <span className="art-num">01</span>
          <h2>{t("The Wall")}</h2>
          <span className="art-count">{images.length ? t("{count} works", { count: images.length }) : ''}</span>
        </div>
        {loading && !images.length && <p className="art-loading">{t("Hanging the paintings…")}</p>}
        <div className="art-wall">
          {images.map((src, i) => (
            <button key={src} className="art-frame" onClick={() => setOpen(i)} aria-label={t("Open painting {number}", { number: i + 1 })}>
              <img src={src} alt={t("Painting {number}", { number: i + 1 })} loading="lazy" />
              <span className="art-frame-tag">{t("No. {number}", { number: String(i + 1).padStart(2, "0") })}</span>
            </button>
          ))}
        </div>
        <p className="art-buy">
          {t("Originals available")} — <a href={social.email.href}>{t("inquire by email →")}</a>
        </p>
      </section>

      <div className="art-strip" aria-hidden="true" />

      {/* Writing: opening of the original text; click to read it all */}
      <section className="art-section">
        <div className="art-section-head">
          <span className="art-num">02</span>
          <h2>{t("Creative Writing")}</h2>
        </div>
        <button type="button" className="art-card" aria-haspopup="dialog" onClick={() => setReading(true)}>
          <span className="art-card-excerpt" lang="en">{writingExcerpt}</span>
          <span className="art-btn">{t("Read")}</span>
        </button>
      </section>

      <footer className="art-foot">
        <h2>{t("Follow the studio")}</h2>
        <SocialLinks page="art" className="art-social" />
      </footer>

      <Lightbox images={images} index={open} onClose={() => setOpen(null)} onIndex={setOpen} className="art-lightbox" />
      {reading && <WritingModal onClose={() => setReading(false)} />}
    </div>
  )
}
