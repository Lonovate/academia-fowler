'use client'

import { useLang } from '@/lib/LangContext'
import Icon from './Icon'

export default function TrustStrip() {
  const { lang } = useLang()

  return (
    <section className="trust-strip parallax-stagger" aria-label={lang === 'en' ? 'Fowler Academy commitments' : 'Compromisos de Fowler Academy'}>
      <div><Icon name="heart" /><span><b>{lang === 'en' ? 'Every student known' : 'Cada estudiante conocido'}</b>{lang === 'en' ? 'Thoughtful, individual support' : 'Apoyo individual y atento'}</span></div>
      <div><Icon name="book" /><span><b>{lang === 'en' ? 'Purposeful learning' : 'Aprendizaje con propósito'}</b>{lang === 'en' ? 'Academic and character growth' : 'Crecimiento académico y de carácter'}</span></div>
      <div><Icon name="people" /><span><b>{lang === 'en' ? 'Connected community' : 'Comunidad conectada'}</b>{lang === 'en' ? 'Families, students, educators' : 'Familias, estudiantes, educadores'}</span></div>
    </section>
  )
}
