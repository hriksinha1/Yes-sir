import { pageCopy } from '../data/content'
import { appStoreUrl, playStoreUrl } from '../data/site'
import { Icon } from './Icon'

export function StoreLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`store-links${compact ? ' store-links--compact' : ''}`}>
      <a className="store-link" href={appStoreUrl} aria-label={pageCopy.storeLinks.appStoreLabel}>
        <span className="store-link__mark"><Icon name="apple" size={22} /></span>
        <span>
          <small>{pageCopy.storeLinks.appStorePrompt}</small>
          <strong>{pageCopy.storeLinks.appStoreName}</strong>
        </span>
      </a>
      <a className="store-link" href={playStoreUrl} aria-label={pageCopy.storeLinks.playStoreLabel}>
        <span className="store-link__mark store-link__mark--play"><Icon name="play" size={20} /></span>
        <span>
          <small>{pageCopy.storeLinks.playStorePrompt}</small>
          <strong>{pageCopy.storeLinks.playStoreName}</strong>
        </span>
      </a>
    </div>
  )
}
