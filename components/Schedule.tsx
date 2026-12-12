'use client'

import { useLang } from '@/lib/LangContext'
import Icon from './Icon'
import SectionIntro from './SectionIntro'

export default function Schedule() {
  const { lang } = useLang()

  return (
    <section className="schedule section">
      <div className="parallax-fade">
        <SectionIntro kicker={lang === 'en' ? 'The school day' : 'El d\u00eda escolar'} title={lang === 'en' ? 'A schedule that works for family life.' : 'Un horario que funciona para la vida familiar.'} text={lang === 'en' ? 'Explore our regular day and extended-hours options. Final times and availability will be confirmed by the academy.' : 'Conozca nuestro d\u00eda regular y las opciones de horario extendido. La academia confirmar\u00e1 los horarios finales.'} />
      </div>
      <div className="schedule-grid parallax-stagger">
        <article>
          <span className="tag">{lang === 'en' ? 'Core program' : 'Programa principal'}</span>
          <h3>{lang === 'en' ? 'Regular school day' : 'D\u00eda escolar regular'}</h3>
          <p>{lang === 'en' ? 'A balanced day of focused study, active learning, and community connection.' : 'Un d\u00eda equilibrado de estudio enfocado, aprendizaje activo y conexi\u00f3n comunitaria.'}</p>
          <div className="time"><Icon name="clock" /><span><small>{lang === 'en' ? 'Hours' : 'Horario'}</small>7:00 AM – 3:00 PM</span></div>
          <a href="#inquiry">{lang === 'en' ? 'Ask about the schedule' : 'Pregunte sobre el horario'} <Icon name="arrow" /></a>
        </article>
        <article className="featured">
          <span className="tag">{lang === 'en' ? 'Additional flexibility' : 'Flexibilidad adicional'}</span>
          <h3>{lang === 'en' ? 'Extended care' : 'Cuido extendido'}</h3>
          <p>{lang === 'en' ? 'Additional time for families who need a longer day, with supervised activities after regular hours.' : 'Tiempo adicional para familias que necesitan un d\u00eda m\u00e1s largo, con actividades supervisadas despu\u00e9s del horario regular.'}</p>
          <div className="time"><Icon name="clock" /><span><small>{lang === 'en' ? 'Hours' : 'Horario'}</small>3:00 PM – 5:30 PM</span></div>
          <a href="#inquiry">{lang === 'en' ? 'Request program details' : 'Solicitar detalles del programa'} <Icon name="arrow" /></a>
        </article>
      </div>
    </section>
  )
}
