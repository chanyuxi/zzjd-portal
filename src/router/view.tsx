import type { Page, StaticPath } from './pages'
import type { ComponentType } from 'react'

import { About, Qualifications } from '@/modules/company'
import Contact from '@/modules/contact'
import { Guides } from '@/modules/guides'
import { GuideArticle } from '@/modules/guides/article'
import Home from '@/modules/home'
import { Privacy, SiteMap, Terms } from '@/modules/information'
import { NotFound } from '@/modules/information/not-found'
import { Services } from '@/modules/services'
import { FAQ } from '@/modules/services/faq'
import { ServiceDetail } from '@/modules/services/service-detail'

const views: Record<StaticPath, ComponentType> = {
  '/': Home,
  '/404': NotFound,
  '/about': About,
  '/contact': Contact,
  '/faq': FAQ,
  '/insights': Guides,
  '/privacy': Privacy,
  '/qualifications': Qualifications,
  '/services': Services,
  '/sitemap': SiteMap,
  '/terms': Terms,
}

export function PageContent({ page }: { page: Page }) {
  if ('service' in page) return <ServiceDetail service={page.service} />
  if ('guide' in page) return <GuideArticle guide={page.guide} />
  const View = views[page.path]
  return <View />
}
