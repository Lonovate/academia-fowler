'use client'

import { useLang } from '@/lib/LangContext'
import { photos } from '@/lib/constants'
import Icon from './Icon'
import SectionIntro from './SectionIntro'
import ButtonLink from './ButtonLink'

export default function Support() {
  const { lang } = useLang()

  return (
    <section className="support section" id="student-life">
      <div className="support-copy parallax-fade-left">
        <SectionIntro light kicker={lang === 'en' ? 'Inclusive education' : 'Educaci\u00f3n inclusiva'} title={lang === 'en' ? 'Every Student Deserves to Be Known, Understood, Supported and Valued.' : 'Cada estudiante merece ser conocido, comprendido, apoyado y valorado.'} text={lang === 'en' ? 'At Academia Fowler, we recognize that every student is unique and that every family has its own story. We welcome open conversations to better understand each child\u2019s individual needs and explore how our personalized learning environment may support their growth. We listen with care, approach every conversation with compassion, and respect each family\u2019s privacy.' : 'En Academia Fowler, reconocemos que cada estudiante es \u00fanico y que cada familia tiene su propia historia. Damos la bienvenida a conversaciones abiertas para comprender mejor las necesidades individuales de cada ni\u00f1o y explorar c\u00f3mo nuestro entorno de aprendizaje personalizado puede apoyar su crecimiento. Escuchamos con cuidado, abordamos cada conversaci\u00f3n con compasi\u00f3n y respetamos la privacidad de cada familia.'} />
        <ButtonLink href="#inquiry">{lang === 'en' ? 'Talk about your child\u2019s needs' : 'Hablemos de las necesidades de su hijo'}</ButtonLink>
      </div>
      <div className="support-image parallax-scale">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photos.science} alt="Educator and student exploring a science activity" />
        <div className="support-badge"><Icon name="heart" /><span><b>{lang === 'en' ? 'Listen first' : 'Escuchar primero'}</b>{lang === 'en' ? 'Support with dignity' : 'Apoyo con dignidad'}</span></div>
      </div>
    </section>
  )
}
