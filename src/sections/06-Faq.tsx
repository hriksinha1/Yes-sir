import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion'
import { pageCopy } from '../data/content'
import { faqs } from '../data/faqs'
import ContactOptions from './ContactOptions'

export default function FaqSection() {
  const copy = pageCopy.faq
  const [open, setOpen] = useState('faq-0')

  return (
    <section className="faq-section section" id="faq" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <div className="faq-aside">
          <SectionHeading
            id="faq-title"
            eyebrow={copy.eyebrow}
            title={copy.title}
            lead={copy.description}
          />
          <ContactOptions />
        </div>
        <div className="faq-content">
          <Accordion
            className="faq-list"
            type="single"
            collapsible
            value={open}
            onValueChange={setOpen}
            data-reveal="group"
          >
            {faqs.map((item, index) => (
              <AccordionItem key={item.question} value={`faq-${index}`}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>
                  <p>{item.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <details className="about-details" data-reveal>
            <summary>
              <span>{pageCopy.seo.aboutSummary}</span>
              <span className="faq-item__icon" aria-hidden="true">
                <Plus className="faq-item__plus" size={18} />
                <Minus className="faq-item__minus" size={18} />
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
