import type { Page } from './pages'

import { SITE } from '@/constants/app'

import { assetUrl } from './assets'
import { breadcrumbs, pageTitle } from './pages'

export default function Metadata({ page }: { page: Page }) {
  const origin = import.meta.env.VITE_SITE_ORIGIN
  const title = pageTitle(page)
  return (
    <>
      <title>{title}</title>
      <meta
        content={page.description}
        name="description"
      />
      <meta
        content={title}
        property="og:title"
      />
      <meta
        content={page.description}
        property="og:description"
      />
      <meta
        content={'guide' in page ? 'article' : 'website'}
        property="og:type"
      />
      <meta
        content={SITE.name}
        property="og:site_name"
      />
      <meta
        content="zh_CN"
        property="og:locale"
      />
      {origin && page.path !== '/404'
        ? publicMetadata(page, origin)
        : (
            <meta
              content="noindex, nofollow"
              name="robots"
            />
          )}
    </>
  )
}

function publicMetadata(page: Page, origin: string) {
  const { path } = page
  const url = origin + assetUrl(path)
  const data = path === '/'
    ? { '@type': 'Organization', 'name': SITE.name, url }
    : {
        '@type': 'BreadcrumbList',
        'itemListElement': breadcrumbs(page).map((item, index) => ({
          '@type': 'ListItem',
          'item': origin + assetUrl(item.path),
          'name': item.name,
          'position': index + 1,
        })),
      }
  const json = JSON.stringify({ '@context': 'https://schema.org', ...data }).replaceAll('<', '\\u003c')
  return (
    <>
      <link
        href={url}
        rel="canonical"
      />
      <meta
        content={url}
        property="og:url"
      />
      <meta
        content={origin + assetUrl('/images/shop.webp')}
        property="og:image"
      />
      <meta
        content={`${SITE.name}门店招牌`}
        property="og:image:alt"
      />
      <script type="application/ld+json">{json}</script>
    </>
  )
}
