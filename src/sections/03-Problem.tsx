import { problemCopy, problems } from '../data/problems'

export default function Problem() {
  return (
    <section className="problem-section section" id="problem" aria-labelledby="problem-title">
      <div className="container problem-layout">
        <div className="problem-heading">
          <h2 id="problem-title" className="t-title-1">{problemCopy.title}</h2>
          <p>{problemCopy.description}</p>
        </div>
        <ul className="problem-list">
          {problems.map((problem, index) => (
            <li key={problem.title}>
              <span className="problem-list__number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3>{problem.title}</h3>
                <p>{problem.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="problem-bridge">{problemCopy.bridge}</p>
      </div>
    </section>
  )
}
