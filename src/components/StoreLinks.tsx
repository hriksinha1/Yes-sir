import { pageCopy } from '../data/content'
import { marks } from '../data/images'
import { appStoreUrl, playStoreUrl } from '../data/site'

/** App store links using Apple's and Google's official badge artwork; the alt text is the link name. */
export function StoreLinks() {
  const copy = pageCopy.storeLinks
  const badges = [
    { href: appStoreUrl, art: marks.appStore, label: copy.appStore },
    { href: playStoreUrl, art: marks.googlePlay, label: copy.playStore },
  ]

  return (
    <div className="store-links">
      {badges.map((badge) => (
        <a className="store-link" href={badge.href} key={badge.href}>
          <img src={badge.art.src} alt={badge.label} width={badge.art.width} height={badge.art.height} loading="lazy" />
        </a>
      ))}
    </div>
  )
}
