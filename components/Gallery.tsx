'use client'

import { useRef, useEffect, useCallback } from 'react'
import { useLang } from '@/lib/LangContext'
import SectionIntro from './SectionIntro'

const values = {
  en: [
    { title: 'Love', img: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=800&q=84' },
    { title: 'Dignity', img: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=84' },
    { title: 'Collaboration', img: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=84' },
    { title: 'Hope', img: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=84' },
    { title: 'Excellence', img: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=800&q=84' },
  ],
  es: [
    { title: 'Amor', img: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=800&q=84' },
    { title: 'Dignidad', img: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=84' },
    { title: 'Colaboración', img: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=84' },
    { title: 'Esperanza', img: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=84' },
    { title: 'Excelencia', img: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=800&q=84' },
  ],
}

export default function Gallery() {
  const { lang } = useLang()
  const items = values[lang]
  const gridRef = useRef<HTMLDivElement>(null)

  const fitText = useCallback(() => {
    if (!gridRef.current) return
    const headings = Array.from(gridRef.current.querySelectorAll<HTMLHeadingElement>('h3'))
    if (!headings.length) return

    // Reset all to a large size
    headings.forEach(h => { h.style.fontSize = '40px' })

    // Find the narrowest container (all should be equal, but just in case)
    const containerWidth = Math.min(
      ...headings.map(h => h.parentElement!.clientWidth)
    )

    // Find which heading is widest at the current font size
    const widest = Math.max(...headings.map(h => h.scrollWidth))

    // Scale down: size = 40 * (available / widest), capped at 24
    const size = Math.min(24, Math.floor(40 * (containerWidth / widest)))

    headings.forEach(h => { h.style.fontSize = `${size}px` })
  }, [])

  useEffect(() => {
    fitText()
    window.addEventListener('resize', fitText)
    return () => window.removeEventListener('resize', fitText)
  }, [fitText, lang])

  return (
    <section className="gallery section">
      <div className="parallax-fade">
        <SectionIntro kicker={lang === 'en' ? 'No Bullying Zone' : 'Zona libre de acoso'} title={lang === 'en' ? 'A Non-Judgment Area. A Safe Place to Grow.' : 'Un área sin juicios. Un lugar seguro para crecer.'} text={lang === 'en' ? 'At Academia Fowlie, we stand firmly against bullying. Every student deserves a safe, respectful environment where they can learn and grow without fear.' : 'En Academia Fowlie, nos oponemos firmemente al acoso. Cada estudiante merece un ambiente seguro y respetuoso donde pueda aprender y crecer sin miedo.'} />
      </div>
      <div className="values-grid parallax-stagger" ref={gridRef}>
        {items.map((item, i) => (
          <figure key={i}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.img} alt={item.title} />
            <figcaption><h3>{item.title}</h3></figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
