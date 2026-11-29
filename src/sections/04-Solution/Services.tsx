import { useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Photo } from '../../components/Photo'
import { SectionHeading } from '../../components/SectionHeading'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs'
import { useMediaQuery } from '../../components/useMediaQuery'
import { useTabIndicator } from '../../motion/useTabIndicator'
import { pageCopy } from '../../data/content'
import { services } from '../../data/services'

export default function ServicesSection() {
  const copy = pageCopy.services
  const [active, setActive] = useState(services[0]?.slug ?? '')
  // Beside the photo the index is a column (Up/Down); under 820px it is a two-column grid (Left/Right).
  const compact = useMediaQuery('(max-width: 820px)')
  const listRef = useRef<HTMLDivElement>(null)
  const indicatorRef = useRef<HTMLSpanElement>(null)
  useTabIndicator(listRef, indicatorRef, active)

  return (
    <section className="services-section section section--band" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-intro">
          <SectionHeading id="services-title" eyebrow={copy.eyebrow} title={copy.title} />
          <p className="section-lead section-intro__aside" data-reveal>
            {copy.description}
          </p>
        </div>
        <Tabs
          className="services-layout"
          data-reveal
          data-parallax
          value={active}
          onValueChange={setActive}
          orientation={compact ? 'horizontal' : 'vertical'}
        >
          <TabsList className="service-list" aria-label={copy.listLabel} ref={listRef}>
            {services.map((service, index) => (
              <TabsTrigger key={service.slug} value={service.slug} className="service-tab">
                <span className="service-tab__index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="service-tab__title">{service.title}</span>
                <ArrowRight className="service-tab__arrow" aria-hidden="true" size={18} />
              </TabsTrigger>
            ))}
            <span className="service-list__indicator" aria-hidden="true" ref={indicatorRef} />
          </TabsList>
          {services.map((service) => (
            <TabsContent key={service.slug} value={service.slug} className="service-stage">
              {/* A pointer shortcut only: the same destination is the labelled button below. */}
              <a className="service-stage__media frame frame--link" href={service.href} tabIndex={-1} aria-hidden="true">
                <Photo photo={service.photo} className="service-stage__image" sizes="(max-width: 820px) 100vw, 62vw" />
              </a>
              <div className="service-stage__body">
                <div className="service-stage__text">
                  <h3 className="service-stage__title">{service.title}</h3>
                  {service.description && <p className="service-stage__description">{service.description}</p>}
                  <ul className="service-tags">
                    {service.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
                <div className="service-stage__action">
                  <a className="button button--outline" href={service.href}>
                    {service.action}
                    <ArrowRight aria-hidden="true" size={18} />
                  </a>
                  {service.signInFirst && <p className="service-stage__hint">{copy.signInNote}</p>}
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
