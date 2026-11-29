import { useRef, useState, type KeyboardEvent } from 'react'
import { Button } from '../../components/Button'
import { Icon } from '../../components/Icon'
import { Photo } from '../../components/Photo'
import { SectionHeading } from '../../components/SectionHeading'
import { pageCopy } from '../../data/content'
import { services } from '../../data/services'

export default function ServicesSection() {
  const copy = pageCopy.services
  const [active, setActive] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const service = services[active] ?? services[0]
  if (!service) return null

  const select = (index: number, focus = false) => {
    const next = (index + services.length) % services.length
    setActive(next)
    if (focus) tabRefs.current[next]?.focus()
  }

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const moves: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: services.length - 1,
    }
    const target = moves[event.key]
    if (target === undefined) return
    event.preventDefault()
    select(target, true)
  }

  return (
    <section className="services-section section section--band" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-intro">
          <SectionHeading id="services-title" eyebrow={copy.eyebrow} title={copy.title} accent={copy.titleAccent} />
          <div className="section-intro__aside">
            <p className="section-lead">{copy.description}</p>
            <p className="section-note">{copy.note}</p>
          </div>
        </div>
        <div className="services-layout">
          <div
            className="service-stage"
            id="service-panel"
            role="tabpanel"
            aria-labelledby={`service-tab-${service.slug}`}
          >
            <a className="service-stage__media frame frame--link" href={service.href} tabIndex={-1} aria-hidden="true">
              <Photo
                key={service.slug}
                photo={service.photo}
                className="service-stage__image"
                sizes="(max-width: 820px) 100vw, 62vw"
              />
            </a>
            <div className="service-stage__body">
              <h3 className="service-stage__title">{service.title}</h3>
              <ul className="service-tags">
                {service.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <Button variant="outline" href={service.href}>
                {service.action}
                <Icon name="arrow" />
              </Button>
            </div>
          </div>
          <div className="service-list" role="tablist" aria-label={copy.listLabel} aria-orientation="vertical">
            {services.map((item, index) => {
              const selected = index === active
              return (
                <button
                  key={item.slug}
                  ref={(node) => {
                    tabRefs.current[index] = node
                  }}
                  id={`service-tab-${item.slug}`}
                  className="service-tab"
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="service-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(index)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                >
                  <span className="service-tab__index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="service-tab__title">{item.title}</span>
                  <Icon name="arrow" size={18} />
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
