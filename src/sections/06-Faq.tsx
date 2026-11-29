import { useState } from 'react'
import { pageCopy } from '../data/content'
import { faqs } from '../data/faqs'

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="faq-section section" id="faq" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <div className="faq-heading">
          <h2 id="faq-title" className="t-title-1">
            {pageCopy.faq.title}{' '}<em className="t-accent">{pageCopy.faq.titleAccent}</em>
          </h2>
          <p>{pageCopy.faq.description}</p>
        </div>
        <div className="faq-content">
          <div className="faq-list">
            {faqs.map((item, index) => {
              const isOpen = openIndex === index
              const answerId = `faq-answer-${index}`
              return (
                <article className={`faq-item${isOpen ? ' faq-item--open' : ''}`} key={item.question}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                    >
                      {item.question}
                      <span aria-hidden="true">{isOpen ? pageCopy.faq.open : pageCopy.faq.closed}</span>
                    </button>
                  </h3>
                  <div className="faq-answer" id={answerId} hidden={!isOpen}>
                    <p>{item.answer}</p>
                  </div>
                </article>
              )
            })}
          </div>
          <details className="about-details">
            <summary>
              {pageCopy.seo.aboutSummary}
              <span aria-hidden="true">{pageCopy.faq.closed}</span>
            </summary>
            <div className="about-details__content prose">
              {pageCopy.seo.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </details>
        </div>
      </div>
    </section>
  )
}
