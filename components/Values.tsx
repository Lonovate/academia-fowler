'use client'

import { useLang } from '@/lib/LangContext'
import SectionIntro from './SectionIntro'

export default function Values() {
  const { lang } = useLang()

  return (
    <section className="values section" id="values">
      <div className="parallax-fade">
        <SectionIntro kicker={lang === 'en' ? 'Our foundation' : 'Nuestra base'} title={lang === 'en' ? 'More Than Education. A Foundation for Life.' : 'Más que educación. Una base para la vida.'} text={lang === 'en' ? 'At Academia Fowler, we believe education is about more than academic achievement. It is about building character, strengthening faith, discovering individual potential, and creating meaningful relationships. Our four pillars shape a learning environment where every student is supported, valued, and encouraged to grow.' : 'En Academia Fowler, creemos que la educación va más allá del logro académico. Se trata de formar el carácter, fortalecer la fe, descubrir el potencial individual y crear relaciones significativas. Nuestros cuatro pilares dan forma a un entorno de aprendizaje donde cada estudiante es apoyado, valorado y motivado a crecer.'} />
      </div>
      <div className="value-grid parallax-stagger">
        {(lang === 'en' ? [['01', 'Respect & Responsibility', 'We nurture mutual respect, recognize the dignity of every person, and encourage students to take ownership of their choices, actions, and responsibilities.'], ['02', 'Faith & Compassion', 'Guided by the teachings of Jesus, we cultivate kindness, empathy, love for others, and a genuine commitment to treating everyone with compassion and respect.'], ['03', 'Personalized Learning & Individual Growth', 'Through small learning environments, we provide more focused attention, individual support, and meaningful guidance. We recognize that every student learns differently and encourage curiosity, confidence, and the development of their full potential.'], ['04', 'Family Environment & Shared Values', 'We foster a welcoming, family-oriented environment where families, educators, and students share values, build meaningful relationships, and work together to develop responsible, caring, and well-rounded individuals.']] : [['01', 'Respeto y responsabilidad', 'Fomentamos el respeto mutuo, reconocemos la dignidad de cada persona y motivamos a los estudiantes a asumir la responsabilidad de sus decisiones, acciones y compromisos.'], ['02', 'Fe y compasión', 'Guiados por las enseñanzas de Jesús, cultivamos la bondad, la empatía, el amor al prójimo y un compromiso genuino de tratar a todos con compasión y respeto.'], ['03', 'Aprendizaje personalizado y crecimiento individual', 'A través de entornos de aprendizaje pequeños, brindamos atención más enfocada, apoyo individual y orientación significativa. Reconocemos que cada estudiante aprende de manera diferente y fomentamos la curiosidad, la confianza y el desarrollo de su máximo potencial.'], ['04', 'Ambiente familiar y valores compartidos', 'Fomentamos un ambiente acogedor y familiar donde las familias, los educadores y los estudiantes comparten valores, construyen relaciones significativas y trabajan juntos para desarrollar individuos responsables, solidarios e íntegros.']] as [string, string, string][]).map(([n, title, text]) => (
          <article key={n}><span>{n}</span><h3>{title}</h3><p>{text}</p></article>
        ))}
      </div>
    </section>
  )
}
