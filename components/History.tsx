'use client'

import { useLang } from '@/lib/LangContext'
import SectionIntro from './SectionIntro'

export default function History() {
  const { lang } = useLang()

  return (
    <section className="history section">
      <div className="history-heading parallax-fade">
        <SectionIntro kicker={lang === 'en' ? 'Our story' : 'Nuestra historia'} title={lang === 'en' ? 'Roots that shape where we\u2019re going.' : 'Ra\u00edces que dan forma a nuestro futuro.'} />
        <p>{lang === 'en' ? "Fowler Academy\u2019s history is part of its identity. Verified milestones, dates, and archive imagery can be added here as the official school record is provided." : 'La historia de Fowler Academy es parte de su identidad. Los hitos verificados, fechas e im\u00e1genes de archivo se a\u00f1adir\u00e1n cuando se proporcione el registro oficial de la escuela.'}</p>
      </div>
      <div className="timeline parallax-stagger">
        {(lang === 'en' ? ['Founding of the academy', 'A growing learning community', 'Campus and program development', 'Fowler Academy today'] : ['Fundaci\u00f3n de la academia', 'Una comunidad educativa en crecimiento', 'Desarrollo del campus y programas', 'Fowler Academy hoy']).map((item, i) => (
          <div key={item}>
            <span>{i === 3 ? (lang === 'en' ? 'Today' : 'Hoy') : (lang === 'en' ? 'Year' : 'A\u00f1o')}</span>
            <i />
            <h3>{item}</h3>
            <p>{i === 3 ? (lang === 'en' ? 'A community committed to purposeful learning and individual growth.' : 'Una comunidad comprometida con el aprendizaje con prop\u00f3sito y el crecimiento individual.') : (lang === 'en' ? 'Official historical milestone to be added.' : 'Hito hist\u00f3rico oficial por a\u00f1adir.')}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
