'use client'

import { useLang } from '@/lib/LangContext'

export default function Footer() {
  const { lang } = useLang()

  return (
    <footer>
      <div className="footer-top">
        <a href="#top" className="brand light-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-icon-white.png" alt="Academia Fowler" style={{ height: 50 }} />
        </a>
        <p>{lang === 'en' ? <>Where every student is known,<br />valued, and empowered to grow.</> : <>Donde cada estudiante es conocido,<br />valorado y motivado a crecer.</>}</p>
        <a className="back-top" href="#top">{lang === 'en' ? 'Back to top' : 'Volver arriba'} &#8593;</a>
      </div>
      <div className="footer-bottom">
        <span>&copy; 2026 Fowler Academy</span>
        <span>{lang === 'en' ? 'Privacy' : 'Privacidad'} &middot; {lang === 'en' ? 'Accessibility' : 'Accesibilidad'}</span>
        <span>English / Espa&ntilde;ol</span>
      </div>
    </footer>
  )
}
