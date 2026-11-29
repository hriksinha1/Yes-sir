import { Button } from '../components/Button'
import { pageCopy } from '../data/content'
import { whatsappUrl } from '../data/site'
import { Icon } from '../components/Icon'

export default function WhatsAppSection() {
  return (
    <div className="whatsapp-panel">
      <div className="whatsapp-copy">
        <h3 id="whatsapp-title" className="t-title-2">
          {pageCopy.whatsapp.title}<br />
          <span className="t-accent">{pageCopy.whatsapp.titleAccent}</span>
        </h3>
        <p>{pageCopy.whatsapp.description}</p>
        <Button
          variant="outline"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {pageCopy.whatsapp.action} <Icon name="arrow" />
        </Button>
      </div>
      <a
        className="qr-card"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={pageCopy.whatsapp.qrLabel}
      >
        <img
          src="/images/whatsapp-qr.jpg"
          alt={pageCopy.whatsapp.qrAlt}
          width="300"
          height="300"
          loading="lazy"
        />
        <span>{pageCopy.whatsapp.qrCaption}</span>
      </a>
    </div>
  )
}
