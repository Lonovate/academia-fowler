'use client'

import { useLang } from '@/lib/LangContext'
import { photos } from '@/lib/constants'
import Icon from './Icon'
import SectionIntro from './SectionIntro'

export default function Academics() {
  const { lang } = useLang()

  return (
    <section className="academics section" id="academics">
      <div className="academic-image parallax-scale">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photos.class} alt="Students learning together with a teacher" />
        <div className="image-label">{lang === 'en' ? <>Learning happens<br /><b>together.</b></> : <>El aprendizaje sucede<br /><b>juntos.</b></>}</div>
      </div>
      <div className="academic-copy parallax-fade-right">
        <SectionIntro kicker={lang === 'en' ? 'Academic experience' : 'Experiencia académica'} title={lang === 'en' ? 'A broad education. A deeply personal journey.' : 'Una educación amplia. Un viaje profundamente personal.'} text={lang === 'en' ? 'Students build strong foundations while exploring ideas across disciplines. Our approach connects clear instruction with active discovery.' : 'Los estudiantes construyen bases sólidas mientras exploran ideas en todas las disciplinas. Nuestro enfoque conecta la instrucción clara con el descubrimiento activo.'} />
        <div className="subject-list">
          {(lang === 'en' ? ['Language & communication', 'Mathematics & science', 'Arts, music & creative learning', 'Technology & digital literacy', 'Physical & social development', 'Educational therapy', 'Therapeutic services', 'Extended care', 'Fitness & sport', 'College Board & SPI entrance classes'] : ['Lenguaje y comunicación', 'Matemáticas y ciencias', 'Artes, música y aprendizaje creativo', 'Tecnología y alfabetización digital', 'Desarrollo físico y social', 'Terapia educativa', 'Servicios terapéuticos', 'Cuido extendido', 'Fitness y deporte', 'College Board y clases de entrada SPI']).map((item, i) => (
            <div key={item}><span>{String(i + 1).padStart(2, '0')}</span><p>{item}</p><Icon name="arrow" /></div>
          ))}
        </div>
      </div>
    </section>
  )
}
