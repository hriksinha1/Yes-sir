import { Icon } from '../components/Icon'
import { SectionHeading } from '../components/SectionHeading'
import { pageCopy } from '../data/content'
import { bookingUrl, siteUrl } from '../data/site'

export default function HowItWorks() {
  const copy = pageCopy.steps

  return (
    <section className="steps-section section section--band" id="how-it-works" aria-labelledby="steps-title">
      <div className="container">
        <SectionHeading
          id="steps-title"
          eyebrow={copy.eyebrow}
          title={`${copy.title} ${copy.titleConnector}`}
          accent={copy.titleAccent}
        />
        <ol className="steps-list">
          {copy.items.map((step) => (
            <li className="step" key={step.number}>
              <span className="step__number" aria-hidden="true">{step.number}</span>
              <h3 className="step__title">{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="steps-footer">
          <p className="steps-footer__outcome">{copy.outcome}</p>
          <div className="steps-footer__actions">
            <a className="button button--gold" href={bookingUrl} data-primary-cta>
              {copy.bookingAction}
              <Icon name="arrow" />
            </a>
            <a className="text-link" href={`${siteUrl}/how-it-works`}>
              {copy.link}
              <Icon name="arrow-up-right" size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
