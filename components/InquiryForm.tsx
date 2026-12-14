'use client'

import { type FormEvent, useState } from 'react'
import { useLang } from '@/lib/LangContext'
import Icon from './Icon'

export default function InquiryForm() {
  const { lang, t } = useLang()
  const [submitted, setSubmitted] = useState(false)
  const [formError, setFormError] = useState('')

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) {
      setFormError(lang === 'en' ? 'Please complete all required fields.' : 'Complete todos los campos obligatorios.')
      form.reportValidity()
      return
    }
    setFormError('')
    setSubmitted(true)
    form.reset()
  }

  return (
    <section className="inquiry" id="inquiry">
      <div className="inquiry-copy parallax-fade-left">
        <span className="eyebrow"><i />{lang === 'en' ? 'Begin a conversation' : 'Inicie una conversaci\u00f3n'}</span>
        <h2>{lang === 'en' ? 'Let\u2019s talk about your child\u2019s future.' : 'Hablemos sobre el futuro de su hijo.'}</h2>
        <p>{lang === 'en' ? 'Have questions about Fowler Academy, our educational programs, or the enrollment process? Share your information and our team can follow up with you.' : '\u00bfTiene preguntas sobre Fowler Academy, nuestros programas o el proceso de inscripci\u00f3n? Comparta sus datos y nuestro equipo podr\u00e1 comunicarse con usted.'}</p>
        <div className="contact-mini"><Icon name="phone" /><span><small>{lang === 'en' ? 'Phone' : 'Tel\u00e9fono'}</small><a href="tel:7877891350">(787) 789-1350</a> | <a href="tel:7877905664">(787) 790-5664</a></span></div>
        <div className="contact-mini"><Icon name="mail" /><span><small>{lang === 'en' ? 'Email' : 'Correo'}</small><a href="mailto:academiafowler@gmail.com">academiafowler@gmail.com</a></span></div>
      </div>
      <form onSubmit={submitForm} noValidate className="parallax-fade-right">
        {submitted ? (
          <div className="success">
            <span><Icon name="check" /></span>
            <h3>{lang === 'en' ? 'Thank you for reaching out.' : 'Gracias por comunicarse.'}</h3>
            <p>{lang === 'en' ? 'We have received your inquiry and will be in touch shortly.' : 'Hemos recibido su consulta y nos comunicaremos con usted pronto.'}</p>
            <button type="button" onClick={() => setSubmitted(false)}>{lang === 'en' ? 'Send another inquiry' : 'Enviar otra consulta'}</button>
          </div>
        ) : (
          <>
            <div className="form-row">
              <label>{lang === 'en' ? 'First name' : 'Nombre'} *<input name="firstName" required autoComplete="given-name" /></label>
              <label>{lang === 'en' ? 'Last name' : 'Apellido'} *<input name="lastName" required autoComplete="family-name" /></label>
            </div>
            <div className="form-row">
              <label>{lang === 'en' ? 'Email address' : 'Correo electr\u00f3nico'} *<input name="email" type="email" required autoComplete="email" /></label>
              <label>{lang === 'en' ? 'Phone number' : 'N\u00famero de tel\u00e9fono'} *<input name="phone" type="tel" required autoComplete="tel" /></label>
            </div>
            <label>{lang === 'en' ? 'How can we help?' : '\u00bfC\u00f3mo podemos ayudarle?'} *<textarea name="message" required rows={4} placeholder={lang === 'en' ? 'Tell us what you would like to learn about\u2026' : 'Cu\u00e9ntenos qu\u00e9 le gustar\u00eda saber\u2026'} /></label>
            {formError && <p className="form-error">{formError}</p>}
            <button className="submit" type="submit">{t.request}<Icon name="arrow" /></button>
            <small className="privacy">{lang === 'en' ? 'By submitting, you agree to be contacted about your inquiry. Please do not include private medical information.' : 'Al enviar, acepta ser contactado sobre su consulta. Por favor no incluya informaci\u00f3n m\u00e9dica privada.'}</small>
          </>
        )}
      </form>
    </section>
  )
}
