import { ArrowRight, ArrowUpRight, Mail, MessageCircle, Phone, type LucideIcon } from 'lucide-react'
import { ExternalLink } from '../components/ExternalLink'
import { pageCopy } from '../data/content'
import { marks } from '../data/images'
import { email, emailLink, phone, phoneLink, whatsappUrl } from '../data/site'

interface Option {
  icon: LucideIcon
  label: string
  value: string
  note: string
  href: string
  external: boolean
}

export default function ContactOptions() {
  const copy = pageCopy.contact
  const options: Option[] = [
    { icon: Phone, label: copy.call, value: phone, note: copy.callNote, href: phoneLink, external: false },
    { icon: MessageCircle, label: copy.whatsapp, value: copy.whatsappValue, note: copy.whatsappNote, href: whatsappUrl, external: true },
    { icon: Mail, label: copy.email, value: email, note: copy.emailNote, href: emailLink, external: false },
  ]

  return (
    <div className="contact-options" id="contact" data-reveal="group">
      <p className="contact-options__title">{copy.title}</p>
      <p className="contact-options__description">{copy.description}</p>
      <ul>
        {options.map(({ icon: Icon, ...option }) => {
          const Arrow = option.external ? ArrowUpRight : ArrowRight
          const body = (
            <>
              <Icon className="contact-option__icon" aria-hidden="true" size={18} />
              <span className="contact-option__text">
                <span className="contact-option__label">{option.label}</span>
                <span className="contact-option__value">{option.value}</span>
                <span className="contact-option__note">{option.note}</span>
              </span>
              <Arrow className="contact-option__arrow" aria-hidden="true" size={18} />
            </>
          )
          return (
            <li key={option.label}>
              {option.external ? (
                <ExternalLink className="contact-option" href={option.href}>
                  {body}
                </ExternalLink>
              ) : (
                <a className="contact-option" href={option.href}>
                  {body}
                </a>
              )}
            </li>
          )
        })}
      </ul>
      {/* Only useful on a second screen, so touch devices hide it (CSS). */}
      <figure className="contact-qr">
        <img
          src={marks.whatsappQr.src}
          alt={copy.qrAlt}
          width={marks.whatsappQr.width}
          height={marks.whatsappQr.height}
          loading="lazy"
        />
        <figcaption>{copy.qrCaption}</figcaption>
      </figure>
    </div>
  )
}
