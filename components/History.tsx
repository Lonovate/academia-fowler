'use client'

import { useLang } from '@/lib/LangContext'
import SectionIntro from './SectionIntro'

export default function History() {
  const { lang } = useLang()

  return (
    <section className="history section">
      <div className="history-heading parallax-fade">
        <SectionIntro kicker={lang === 'en' ? 'Our story' : 'Nuestra historia'} title={lang === 'en' ? 'Roots that shape where we\u2019re going.' : 'Ra\u00edces que dan forma a nuestro futuro.'} />
        <p>{lang === 'en' ? "Fowler Academy\u2019s history is part of its identity. Every milestone reflects our commitment to building a learning community rooted in faith, respect, and individual growth." : 'La historia de Fowler Academy es parte de su identidad. Cada hito refleja nuestro compromiso de construir una comunidad educativa arraigada en la fe, el respeto y el crecimiento individual.'}</p>
      </div>
      <div className="timeline parallax-stagger">
        {(lang === 'en' ? ['Founding of the academy', 'A growing learning community', 'Campus and program development', 'Fowler Academy today'] : ['Fundaci\u00f3n de la academia', 'Una comunidad educativa en crecimiento', 'Desarrollo del campus y programas', 'Fowler Academy hoy']).map((item, i) => (
          <div key={item}>
            <span>{i === 3 ? (lang === 'en' ? 'Today' : 'Hoy') : (lang === 'en' ? 'Year' : 'A\u00f1o')}</span>
            <i />
            <h3>{item}</h3>
            <p>{i === 3 ? (lang === 'en' ? 'A community committed to purposeful learning and individual growth.' : 'Una comunidad comprometida con el aprendizaje con prop\u00f3sito y el crecimiento individual.') : (lang === 'en' ? 'A meaningful step in our journey of faith, learning, and community.' : 'Un paso significativo en nuestro camino de fe, aprendizaje y comunidad.')}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
