import { pageCopy } from '../../data/content'
import { recognition } from '../../data/recognition'

export default function RecognitionSection() {
  return (
    <section className="recognition-section" id="recognition" aria-labelledby="recognition-title">
      <div className="container recognition-content">
        <h2 id="recognition-title" className="t-title-1">
          {pageCopy.recognition.title}
        </h2>
        <div className="recognition-grid">
          {recognition.map((item) => (
            <figure className="recognition-item" key={item.image}>
              <a href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.alt}>
                <img src={item.image} alt="" width="1200" height="1200" loading="lazy" />
              </a>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
