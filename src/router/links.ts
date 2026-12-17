import type { Service } from '../constants/services'

export const servicePath = (slug: Service['slug']) => `/services/${slug}` as const
export const guidePath = (slug: string) => `/insights/${slug}` as const

export function contactHref(slug?: string) {
  return slug ? `/contact?service=${encodeURIComponent(slug)}#checklist` : '/contact'
}
