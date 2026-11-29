import { useCarousel } from '../../components/Carousel'
import { Button } from '../../components/Button'
import { Icon } from '../../components/Icon'
import { SectionHeading } from '../../components/SectionHeading'
import { pageCopy } from '../../data/content'
import { services } from '../../data/services'

export default function ServicesSection() {
  const carousel = useCarousel(services)
  const service = carousel.current

  return (
    <section className="services-section section" id="services" aria-labelledby="services-title">
      <div className="container">
        <SectionHeading className="section-heading--split">
          <div>
            <h2 id="services-title" className="t-title-1">
              {pageCopy.services.title}{' '}{pageCopy.services.titleAccent}
            </h2>
            <p>{pageCopy.services.description}</p>
          </div>
          <div className="carousel-controls">
            <button type="button" onClick={carousel.previous} aria-label={pageCopy.services.previous}>
              <Icon name="arrow-left" />
            </button>
            <button type="button" onClick={carousel.next} aria-label={pageCopy.services.next}>
              <Icon name="arrow" />
            </button>
          </div>
        </SectionHeading>
        <article className="service-stage" aria-live="polite">
          <div className="service-stage__visual">
            <img
              className="service-stage__image"
              src={service.image}
              alt={service.alt}
              width={service.width}
              height={service.height}
              loading="lazy"
              style={{ objectPosition: service.imagePosition }}
            />
          </div>
          <div className="service-stage__content">
            <p className="service-stage__count">
              {String(carousel.index + 1).padStart(2, '0')} / {String(carousel.count).padStart(2, '0')}
            </p>
            <h3>{service.title}</h3>
            <div className="service-tags">
              {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
            <Button variant="gold" href={service.href}>
              {service.action} <Icon name="arrow" />
            </Button>
          </div>
        </article>
        <div className="service-dots" aria-label={pageCopy.services.choose}>
          {services.map((item, index) => (
            <button
              key={item.title}
              type="button"
              aria-label={pageCopy.services.show(item.title)}
              aria-current={carousel.index === index ? 'true' : undefined}
              onClick={() => carousel.select(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
