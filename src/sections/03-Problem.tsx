import { Icon } from '../components/Icon'
import { Photo } from '../components/Photo'
import { SectionHeading } from '../components/SectionHeading'
import { pageCopy } from '../data/content'
import { photos } from '../data/images'
import { pillars } from '../data/pillars'
import { problemCopy, problems } from '../data/problems'

/** Section 3 (the worry) and 4a (the answer) side by side: each pain is paired with its pillar. */
export default function Problem() {
  const copy = pageCopy.problem

  return (
    <section className="problem-section section" id="problem" aria-labelledby="problem-title">
      <div className="container">
        <div className="problem-intro">
          <SectionHeading id="problem-title" eyebrow={copy.eyebrow} title={problemCopy.title} lead={problemCopy.description} />
          <figure className="problem-photo frame">
            <Photo photo={photos.problem} sizes="(max-width: 820px) 100vw, 40vw" />
          </figure>
        </div>
        <div className="answer-table" id="solution">
          <div className="answer-table__head" aria-hidden="true">
            <span />
            <span>{copy.worryLabel}</span>
            <span>{copy.answerLabel}</span>
          </div>
          <ol className="answer-table__rows">
            {problems.map((problem, index) => {
              const pillar = pillars[index]
              return (
                <li className="answer-row" key={problem.title}>
                  <span className="answer-row__index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="answer-row__worry">
                    <h3>{problem.title}</h3>
                    <p>{problem.text}</p>
                  </div>
                  {pillar && (
                    <div className="answer-row__answer">
                      <span className="answer-row__icon">
                        <Icon name={pillar.icon} size={22} />
                      </span>
                      <div>
                        <p className="answer-row__title">{pillar.title}</p>
                        <p>{pillar.description}</p>
                      </div>
                    </div>
                  )}
                </li>
              )
            })}
          </ol>
        </div>
        <p className="problem-bridge">{problemCopy.bridge}</p>
      </div>
    </section>
  )
}
