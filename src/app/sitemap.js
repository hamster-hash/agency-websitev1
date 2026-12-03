// app/sitemap.js — one-page site, so one URL. (Hash links like /#faq
// are not separate pages and don't belong in a sitemap.)
const SITE_URL = 'https://reachbyraff.com'

export default function sitemap() {
  return [{ url: SITE_URL, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 }]
}
