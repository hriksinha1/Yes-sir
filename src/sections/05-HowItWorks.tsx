import { Icon } from '../components/Icon'
import { pageCopy } from '../data/content'
import { siteUrl } from '../data/site'

export default function HowItWorks() {
  return (
    <section className="steps-section section" id="how-it-works" aria-labelledby="steps-title">
      <div className="container">
        <div className="steps-intro">
          <h2 id="steps-title" className="t-title-1">
            {pageCopy.steps.title}<br />{pageCopy.steps.titleConnector}{' '}
            <span className="t-accent">{pageCopy.steps.titleAccent}</span>
          </h2>
          <a className="text-link" href={`${siteUrl}/how-it-works`}>
            {pageCopy.steps.link} <Icon name="arrow" size={18} />
          </a>
        </div>
        <ol className="steps-list">
          {pageCopy.steps.items.map((step) => (
            <li className="step" key={step.number}>
              <span className="step__number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <span className="step__rule" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
