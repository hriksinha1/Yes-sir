import { ExternalLink } from '../components/ExternalLink'
import { Icon, type IconName } from '../components/Icon'
import { pageCopy } from '../data/content'
import { email, emailLink, phone, phoneLink, whatsappUrl } from '../data/site'

interface Option {
  icon: IconName
  label: string
  value: string
  note: string
  href: string
  external: boolean
}

export default function ContactOptions() {
  const copy = pageCopy.contact
  const options: Option[] = [
    { icon: 'phone', label: copy.call, value: phone, note: copy.callNote, href: phoneLink, external: false },
    { icon: 'chat', label: copy.whatsapp, value: copy.whatsappValue, note: copy.whatsappNote, href: whatsappUrl, external: true },
    { icon: 'mail', label: copy.email, value: email, note: copy.emailNote, href: emailLink, external: false },
  ]

  return (
    <div className="contact-options" id="contact">
      <p className="contact-options__title">{copy.title}</p>
      <p className="contact-options__description">{copy.description}</p>
      <ul>
        {options.map((option) => {
          const body = (
            <>
              <span className="contact-option__icon">
                <Icon name={option.icon} />
              </span>
              <span className="contact-option__text">
                <span className="contact-option__label">{option.label}</span>
                <span className="contact-option__value">{option.value}</span>
                <span className="contact-option__note">{option.note}</span>
              </span>
              <Icon name={option.external ? 'arrow-up-right' : 'arrow'} size={18} />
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
    </div>
  )
}
