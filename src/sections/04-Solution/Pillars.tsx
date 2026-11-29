import { pageCopy } from '../../data/content'
import { pillars } from '../../data/pillars'

export default function Pillars() {
  return (
    <section className="pillars-section section" id="solution" aria-labelledby="pillars-title">
      <div className="container">
        <h2 id="pillars-title" className="t-title-1">{pageCopy.pillars.title}</h2>
        <ul className="pillars-list">
          {pillars.map((pillar) => (
            <li className="pillar" key={pillar.title}>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
