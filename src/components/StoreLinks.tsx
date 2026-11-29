import { pageCopy } from '../data/content'
import { appStoreUrl, playStoreUrl } from '../data/site'
import { Icon } from './Icon'

/** App store links. The visible words are the accessible name (WCAG 2.5.3 label in name). */
export function StoreLinks() {
  const copy = pageCopy.storeLinks
  return (
    <div className="store-links">
      <a className="store-link" href={appStoreUrl}>
        <span className="store-link__mark" aria-hidden="true"><Icon name="apple" size={22} /></span>
        <span>
          <small>{copy.appStorePrompt}</small>
          <strong>{copy.appStoreName}</strong>
        </span>
      </a>
      <a className="store-link" href={playStoreUrl}>
        <span className="store-link__mark" aria-hidden="true"><Icon name="play" size={20} /></span>
        <span>
          <small>{copy.playStorePrompt}</small>
          <strong>{copy.playStoreName}</strong>
        </span>
      </a>
    </div>
  )
}
