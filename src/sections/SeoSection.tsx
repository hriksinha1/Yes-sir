import { pageCopy } from '../data/content'

export default function SeoSection() {
  return (
    <section className="seo-section section" aria-labelledby="seo-title">
      <div className="container prose">
        <h2 id="seo-title">{pageCopy.seo.title}</h2>
        {pageCopy.seo.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </section>
  )
}
