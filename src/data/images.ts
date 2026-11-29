/**
 * Responsive photographs built by scripts/build-images.py from assets/images-source/.
 * `widths` lists the files that exist as /images/<stem>-<width>.webp.
 * `focus` is the CSS object-position that keeps faces and hands in frame when cropped.
 */
export interface Photo {
  stem: string
  width: number
  height: number
  widths: readonly number[]
  alt: string
  focus: string
}

const standard = [640, 960, 1280, 1672] as const

export const photos = {
  hero: {
    stem: 'trust-session-5',
    width: 1672,
    height: 941,
    widths: standard,
    alt: 'A Yes Sir therapist giving a back massage to a relaxed client in a warmly lit room',
    focus: '60% 40%',
  },
  closing: {
    stem: 'trust-session-3',
    width: 1672,
    height: 941,
    widths: standard,
    alt: 'A Yes Sir therapist working on a client’s shoulders during a session',
    focus: '58% 42%',
  },
  trust: {
    stem: 'trust-session',
    width: 1411,
    height: 752,
    widths: [640, 960, 1280, 1411],
    alt: 'A client resting with his eyes closed while a Yes Sir therapist massages his shoulders',
    focus: '46% 45%',
  },
  problem: {
    stem: 'trust-session-2',
    width: 669,
    height: 365,
    widths: [640, 669],
    alt: 'A therapist’s hands resting on a client’s head during a calm massage',
    focus: '40% 50%',
  },
} satisfies Record<string, Photo>

export const photoSrc = (photo: Photo, width: number) => `/images/${photo.stem}-${width}.webp`

export const photoSrcSet = (photo: Photo) =>
  photo.widths.map((width) => `${photoSrc(photo, width)} ${width}w`).join(', ')

/** The middle width is a sensible default `src` for browsers that ignore srcset. */
export const photoFallback = (photo: Photo) =>
  photoSrc(photo, photo.widths[Math.min(1, photo.widths.length - 1)] ?? photo.width)

export const marks = {
  logo: { src: '/images/yes-sir-logo.webp', width: 320, height: 140 },
  privacy: { src: '/images/badge-privacy.webp', width: 160, height: 182, alt: '100% privacy' },
  lgbtq: { src: '/images/badge-lgbtq.webp', width: 160, height: 160, alt: 'LGBTQ friendly' },
  certified: { src: '/images/badge-certified.webp', width: 160, height: 182, alt: 'Certified therapists' },
}
