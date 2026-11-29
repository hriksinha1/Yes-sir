import { pageCopy } from '../../data/content'
import { recognition } from '../../data/recognition'

export default function RecognitionSection() {
  return (
    <section className="recognition-section section" aria-labelledby="recognition-title">
      <div className="container">
        <h2 id="recognition-title" className="t-title-1">
          {pageCopy.recognition.title}{' '}<em className="t-accent">{pageCopy.recognition.titleAccent}</em>
        </h2>
        <div className="recognition-grid">
          {recognition.map((item) => (
            <figure className="recognition-item" key={item.image}>
              <img src={item.image} alt={item.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
