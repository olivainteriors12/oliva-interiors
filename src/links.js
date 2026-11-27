import { site } from '../site.config.js'

const isPlaceholder = (value) => value.startsWith('[')

export const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent('Studio enquiry')}`

// Until a real profile is set, point at Instagram itself rather than a broken relative URL.
export const instagramHref = isPlaceholder(site.instagramUrl)
  ? 'https://www.instagram.com/'
  : site.instagramUrl
