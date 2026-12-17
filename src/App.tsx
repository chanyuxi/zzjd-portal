import { useLayoutEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router'

import { PageIntro } from '@/components/common/page-intro'
import Layout from '@/components/layout'
import Metadata from '@/router/metadata'
import { resolvePage } from '@/router/pages'
import { PageContent } from '@/router/view'

export default function App() {
  const { hash, key, pathname, search } = useLocation()
  const navigation = useNavigationType()
  const page = resolvePage(pathname)

  useLayoutEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) {
      const smooth = hash === '#top' && navigation !== 'POP' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant' })
      target.focus({ preventScroll: true })
    }
    else if (navigation !== 'POP') {
      window.scrollTo(0, 0)
      document.getElementById('main')?.focus({ preventScroll: true })
    }
  }, [hash, key, navigation])

  return (
    <Layout
      key={pathname + search}
      page={page}
    >
      <Metadata page={page} />
      {page.path !== '/' && page.path !== '/404' && <PageIntro page={page} />}
      <PageContent page={page} />
    </Layout>
  )
}
