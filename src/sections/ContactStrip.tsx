import { Icon } from '../components/Icon'
import { pageCopy } from '../data/content'
import { email, phone, phoneLink } from '../data/site'

export default function ContactStrip() {
  return (
    <section className="contact-strip" id="contact" aria-label={pageCopy.contact.label}>
      <div className="container contact-strip__inner">
        <a href={`tel:${phoneLink}`}>
          <Icon name="phone" />
          <span>
            <small>{pageCopy.contact.call}</small>
            <strong>{phone}</strong>
            <small>{pageCopy.contact.availability}</small>
          </span>
          <Icon name="arrow" size={18} />
        </a>
        <a href={`mailto:${email}`}>
          <Icon name="mail" />
          <span>
            <small>{pageCopy.contact.email}</small>
            <strong>{email}</strong>
            <small>{pageCopy.contact.replyTime}</small>
          </span>
          <Icon name="arrow" size={18} />
        </a>
      </div>
    </section>
  )
}
