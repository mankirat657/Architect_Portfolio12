import { useEffect } from 'react'

const SITE_NAME = 'Anand Atelier'
const SITE_URL = 'https://www.anandatelier.in'
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * Sets document title + meta description + Open Graph / Twitter tags for the
 * current route. Plain DOM, no extra dependency — safe to call from any page.
 */
export default function useSeo({ title, description, path = '', image = DEFAULT_IMAGE }) {
  useEffect(() => {
    const fullTitle = title ? `${title} — ${SITE_NAME}` : `${SITE_NAME} — Architecture Studio`
    const url = `${SITE_URL}${path}`

    document.title = fullTitle
    if (description) {
      upsertMeta('name', 'description', description)
      upsertMeta('property', 'og:description', description)
      upsertMeta('name', 'twitter:description', description)
    }
    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:image', image)
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:image', image)
    upsertLink('canonical', url)

    window.scrollTo(0, 0)
  }, [title, description, path, image])
}
