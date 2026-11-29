import { useState } from 'react'
import { Icon } from '../components/Icon'
import { SectionHeading } from '../components/SectionHeading'
import { pageCopy } from '../data/content'
import { faqs } from '../data/faqs'
import ContactOptions from './ContactOptions'

export default function FaqSection() {
  const copy = pageCopy.faq
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="faq-section section" id="faq" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <div className="faq-aside">
          <SectionHeading id="faq-title" eyebrow={copy.eyebrow} title={copy.title} accent={copy.titleAccent} lead={copy.description} />
          <ContactOptions />
        </div>
        <div className="faq-content">
          <div className="faq-list">
            {faqs.map((item, index) => {
              const isOpen = openIndex === index
              const answerId = `faq-answer-${index}`
              const questionId = `faq-question-${index}`
              return (
                <div className={`faq-item${isOpen ? ' faq-item--open' : ''}`} key={item.question}>
                  <h3>
                    <button
                      id={questionId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                    >
                      <span>{item.question}</span>
                      <span className="faq-item__icon" aria-hidden="true">
                        <Icon name={isOpen ? 'minus' : 'plus'} size={18} />
                      </span>
                    </button>
                  </h3>
                  <div className="faq-answer" id={answerId} role="region" aria-labelledby={questionId} hidden={!isOpen}>
                    <p>{item.answer}</p>
                  </div>
                </div>
              )
            })}
          </div>
          <details className="about-details">
            <summary>
              <span>{pageCopy.seo.aboutSummary}</span>
              <span className="faq-item__icon" aria-hidden="true">
                <span className="about-details__closed"><Icon name="plus" size={18} /></span>
                <span className="about-details__open"><Icon name="minus" size={18} /></span>
              </span>
            </summary>
            <div className="about-details__content">
              {pageCopy.seo.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </details>
        </div>
      </div>
    </section>
  )
}
