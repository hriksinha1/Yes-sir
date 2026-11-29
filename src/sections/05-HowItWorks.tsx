import { ArrowUpRight } from 'lucide-react'
import { BookingLink } from '../components/BookingLink'
import { SectionHeading } from '../components/SectionHeading'
import { pageCopy } from '../data/content'
import { siteUrl } from '../data/site'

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
        <ol className="steps-list" data-reveal="group">
          {copy.items.map((step) => (
            <li className="step panel" key={step.number}>
              <span className="step__number" aria-hidden="true">{step.number}</span>
              <span className="step__rule" aria-hidden="true" data-reveal="rule" />
              <h3 className="step__title">{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="steps-footer" data-reveal>
          <p className="steps-footer__outcome">{copy.outcome}</p>
          <div className="steps-footer__actions">
            <BookingLink watched />
            <a className="text-link" href={`${siteUrl}/how-it-works`}>
              {copy.link}
              <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
