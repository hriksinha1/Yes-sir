import { Icon } from '../../components/Icon'
import { useCarousel } from '../../components/Carousel'
import { SectionHeading } from '../../components/SectionHeading'
import { pageCopy } from '../../data/content'
import { reviews } from '../../data/reviews'

export default function ReviewsSection() {
  const carousel = useCarousel(reviews)
  const review = carousel.current

  return (
    <section className="reviews-section section" aria-labelledby="reviews-title">
      <div className="container">
        <SectionHeading className="section-heading--split">
          <h2 id="reviews-title" className="t-title-1">
            {pageCopy.reviews.title}{' '}<em className="t-accent">{pageCopy.reviews.titleAccent}</em>
          </h2>
          <div className="carousel-controls">
            <button type="button" onClick={carousel.previous} aria-label={pageCopy.reviews.previous}>
              <Icon name="arrow-left" />
            </button>
            <button type="button" onClick={carousel.next} aria-label={pageCopy.reviews.next}>
              <Icon name="arrow" />
            </button>
          </div>
        </SectionHeading>
        <article className="review" aria-live="polite">
          <div className="review__mark" aria-hidden="true">{pageCopy.reviews.quoteMark}</div>
          <blockquote>{review.quote}</blockquote>
          <div className="review__footer">
            <div className="review__person">
              <span className="review__avatar" aria-hidden="true">{review.name.charAt(0)}</span>
              <span>
                <strong>{review.name}</strong>
                <small>{review.date} · {review.source}</small>
              </span>
            </div>
          </div>
        </article>
        <div className="review-dots" aria-label={pageCopy.reviews.choose}>
          {reviews.map((item, index) => (
            <button
              key={item.name}
              type="button"
              aria-label={pageCopy.reviews.showBy(item.name)}
              aria-current={carousel.index === index ? 'true' : undefined}
              onClick={() => carousel.select(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
