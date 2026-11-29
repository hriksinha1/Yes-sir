import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { ExternalLink } from '../../components/ExternalLink'
import { SectionHeading } from '../../components/SectionHeading'
import { useScrollRail } from '../../components/useScrollRail'
import { pageCopy } from '../../data/content'
import { reviews } from '../../data/reviews'

const pad = (value: number) => String(value).padStart(2, '0')

export default function ReviewsSection() {
  const copy = pageCopy.reviews
  const rail = useScrollRail<HTMLUListElement>()
  const first = rail.first + 1
  const last = Math.min(reviews.length, rail.first + rail.visible)

  return (
    <section className="reviews-section section section--band" id="reviews" aria-labelledby="reviews-title">
      <div className="container">
        <div className="reviews-head">
          <SectionHeading id="reviews-title" eyebrow={copy.eyebrow} title={copy.title} />
          <div className="pager" data-reveal>
            <button type="button" className="icon-button" onClick={rail.previous} aria-label={copy.previous}>
              <ArrowLeft aria-hidden="true" size={18} />
            </button>
            <p className="pager__count" aria-live="polite">
              <span className="sr-only">{copy.position(first, last, reviews.length)}</span>
              <span aria-hidden="true">
                {first === last ? pad(first) : `${pad(first)}–${pad(last)}`}
                <span className="pager__total"> / {pad(reviews.length)}</span>
              </span>
            </p>
            <button type="button" className="icon-button" onClick={rail.next} aria-label={copy.next}>
              <ArrowRight aria-hidden="true" size={18} />
            </button>
          </div>
        </div>
        {/* A scrollable region has to be reachable by keyboard, hence the tab stop on the list. */}
        <ul className="review-rail" ref={rail.ref} tabIndex={0} aria-label={copy.listLabel} data-reveal="slide">
          {reviews.map((review) => (
            <li className="review" key={review.name}>
              <figure>
                <blockquote>
                  <p>“{review.quote}”</p>
                </blockquote>
                <figcaption>
                  <span className="review__avatar" aria-hidden="true">{review.name.charAt(0)}</span>
                  <span className="review__person">
                    <strong>{review.name}</strong>
                    <ExternalLink href={review.sourceUrl} className="review__source">
                      {copy.readOn(review.source)}
                      <ArrowUpRight aria-hidden="true" size={16} />
                    </ExternalLink>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
