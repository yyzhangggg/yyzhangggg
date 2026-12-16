import { useLanguage } from '../i18n/Language'
import { useMemo, useState } from 'react'
import { social } from '../content/site'
import { asset } from '../utils/assetPath'
import { leopardTile } from '../utils/leopard'
import useImageFolder from '../hooks/useImageFolder'
import Lightbox from '../components/Lightbox'
import SocialLinks from '../components/SocialLinks'
import '../styles/pages.css'
import '../styles/art.css'

export default function ArtPortfolio() {
  const { language, t } = useLanguage()
  const { images, loading } = useImageFolder('painting')
  const [open, setOpen] = useState(null)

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

      {/* Writing: direct download of the original file, no excerpt or summary */}
      <section className="art-section">
        <div className="art-section-head">
          <span className="art-num">02</span>
          <h2>{t("Creative Writing")}</h2>
        </div>
        <a className="art-btn" href={asset('writings/creative-writing.docx')} download>{t("Download .docx")}</a>
      </section>

      <footer className="art-foot">
        <h2>{t("Follow the studio")}</h2>
        <SocialLinks page="art" className="art-social" />
      </footer>

      <Lightbox images={images} index={open} onClose={() => setOpen(null)} onIndex={setOpen} className="art-lightbox" />
    </div>
  )
}
