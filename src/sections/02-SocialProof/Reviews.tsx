import { usePager } from '../../components/Carousel'
import { Icon } from '../../components/Icon'
import { SectionHeading } from '../../components/SectionHeading'
import { useMediaQuery } from '../../components/useMediaQuery'
import { pageCopy } from '../../data/content'
import { reviews } from '../../data/reviews'

export default function ReviewsSection() {
  const copy = pageCopy.reviews
  const compact = useMediaQuery('(max-width: 980px)')
  const pager = usePager(reviews, compact ? 1 : 3)
  const pageLabel = pager.page + 1

  return (
    <section className="reviews-section section section--band" id="reviews" aria-labelledby="reviews-title">
      <div className="container">
        <div className="reviews-head">
          <SectionHeading id="reviews-title" eyebrow={copy.eyebrow} title={copy.title} accent={copy.titleAccent} />
          <div className="pager" role="group" aria-label={copy.title + ' ' + copy.titleAccent}>
            <button type="button" className="icon-button" onClick={pager.previous} aria-label={copy.previous}>
              <Icon name="arrow-left" />
            </button>
            <p className="pager__count" aria-live="polite">
              <span className="sr-only">{copy.page(pageLabel, pager.pageCount)}</span>
              <span aria-hidden="true">
                {String(pageLabel).padStart(2, '0')}
                <span className="pager__total"> / {String(pager.pageCount).padStart(2, '0')}</span>
              </span>
            </p>
            <button type="button" className="icon-button" onClick={pager.next} aria-label={copy.next}>
              <Icon name="arrow" />
            </button>
          </div>
        </div>
        <ul className="review-grid" key={pager.page}>
          {pager.items.map((review) => (
            <li className="review" key={review.name}>
              <figure>
                <blockquote>
                  <p>“{review.quote}”</p>
                </blockquote>
                <figcaption>
                  <span className="review__avatar" aria-hidden="true">{review.name.charAt(0)}</span>
                  <span>
                    <strong>{review.name}</strong>
                    <span className="review__source">{review.source} {copy.sourceSuffix}</span>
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
