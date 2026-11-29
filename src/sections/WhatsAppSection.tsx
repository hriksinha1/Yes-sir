import { Button } from '../components/Button'
import { pageCopy } from '../data/content'
import { whatsappUrl } from '../data/site'
import { Icon } from '../components/Icon'

export default function WhatsAppSection() {
  return (
    <section className="whatsapp-section section" aria-labelledby="whatsapp-title">
      <div className="container whatsapp-panel">
        <div className="whatsapp-copy">
          <h2 id="whatsapp-title">{pageCopy.whatsapp.title}<br /><span>{pageCopy.whatsapp.titleAccent}</span></h2>
          <p>{pageCopy.whatsapp.description}</p>
          <Button
            variant="outline"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            {pageCopy.whatsapp.action} <Icon name="arrow" />
          </Button>
        </div>
        <a
          className="qr-card"
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={pageCopy.whatsapp.qrLabel}
        >
          <img src="/images/whatsapp-qr.jpg" alt={pageCopy.whatsapp.qrAlt} loading="lazy" />
          <span>{pageCopy.whatsapp.qrCaption}</span>
        </a>
      </div>
    </section>
  )
}
