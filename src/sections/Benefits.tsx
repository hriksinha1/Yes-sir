import { Icon } from '../components/Icon'
import { pageCopy } from '../data/content'

export default function Benefits() {
  const [express, privacy, support] = pageCopy.benefits.items

  return (
    <section className="benefits-section" aria-label={pageCopy.benefits.label}>
      <div className="container benefits-list">
        <div className="benefit">
          <Icon name="clock" size={24} />
          <span><strong>{express.title}</strong><small>{express.description}</small></span>
        </div>
        <div className="benefit">
          <span className="benefit__check"><Icon name="check" size={22} /></span>
          <span><strong>{privacy.title}</strong><small>{privacy.description}</small></span>
        </div>
        <div className="benefit">
          <Icon name="phone" size={24} />
          <span><strong>{support.title}</strong><small>{support.description}</small></span>
        </div>
      </div>
    </section>
  )
}
