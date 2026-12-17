import type { Page } from '@/router/pages'
import type { PropsWithChildren } from 'react'

import { ContactCTA } from '@/components/common/consultation'

import Footer from './footer'
import Header from './header'

export default function Layout({ children, page }: PropsWithChildren<{ page: Page }>) {
  const showContact = !['/404', '/contact', '/privacy', '/sitemap', '/terms'].includes(page.path)
  const useLightContact = page.path === '/services' || 'service' in page || page.path === '/about'

  return (
    <div
      className="outline-none"
      id="top"
      tabIndex={-1}
    >
      <a
        className="fixed top-2 left-2 z-20 bg-background p-3 not-focus:sr-only"
        href="#main"
      >
        跳至正文
      </a>
      <Header path={page.path} />
      <main
        id="main"
        tabIndex={-1}
      >
        {children}
        {showContact && (
          <ContactCTA
            light={useLightContact}
            slug={'topic' in page ? page.topic : undefined}
          />
        )}
      </main>
      <Footer highlightContact={!showContact} />
    </div>
  )
}
