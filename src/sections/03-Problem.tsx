import { Clock, Lock, ReceiptText, ShieldCheck, type LucideIcon } from 'lucide-react'
import { Photo } from '../components/Photo'
import { SectionHeading } from '../components/SectionHeading'
import { pageCopy } from '../data/content'
import { photos } from '../data/images'
import { pillars } from '../data/pillars'
import { problemCopy, problems } from '../data/problems'

const pillarIcons: Record<(typeof pillars)[number]['icon'], LucideIcon> = {
  'shield-check': ShieldCheck,
  lock: Lock,
  receipt: ReceiptText,
  clock: Clock,
}

/**
 * Section 3 (the worry) and 4a (the answer) as one card each: the question on top, Yes Sir's
 * answer beneath it, so every pain is visibly resolved in the same place it is raised.
 */
export default function Problem() {
  const copy = pageCopy.problem

  return (
    <section className="problem-section section" id="problem" aria-labelledby="problem-title">
      <div className="container">
        <div className="section-intro">
          <SectionHeading
            id="problem-title"
            className="section-heading--wide"
            eyebrow={copy.eyebrow}
            title={problemCopy.title}
          />
          <p className="section-lead section-intro__aside">{problemCopy.description}</p>
        </div>
        <div className="problem-body">
          <figure className="problem-photo frame">
            <Photo photo={photos.problem} sizes="(max-width: 820px) 100vw, 40vw" />
          </figure>
          <div className="problem-cards">
            <ol className="worry-list" id="solution">
              {problems.map((problem, index) => {
                const pillar = pillars[index]
                const Icon = pillar ? pillarIcons[pillar.icon] : null
                return (
                  <li className="worry-card panel" key={problem.title}>
                    <div className="worry-card__question">
                      <span className="worry-card__index" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h3>{problem.title}</h3>
                        <p>{problem.text}</p>
                      </div>
                    </div>
                    {pillar && Icon && (
                      <div className="worry-card__answer">
                        <span className="worry-card__label">{copy.answerLabel}</span>
                        <div className="worry-card__answer-body">
                          <Icon className="worry-card__icon" aria-hidden="true" size={22} strokeWidth={1.6} />
                          <div>
                            <p className="worry-card__title">{pillar.title}</p>
                            <p>{pillar.description}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </li>
                )
              })}
            </ol>
            <p className="problem-bridge">{problemCopy.bridge}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
