import { MessageCircleMore } from 'lucide-react'
import { Link } from 'react-router'

import { Button } from '@/components/ui/button'
import { cn } from '@/libs/utils'
import { contactHref } from '@/router/links'

export function ConsultLink({ inverse, slug }: { inverse?: boolean, slug?: string }) {
  return (
    <Button
      asChild
      size="lg"
      variant={inverse ? 'inverse' : 'default'}
    >
      <Link to={contactHref(slug)}>
        <MessageCircleMore size={20} />
        {slug ? '准备咨询清单' : '联系顾问'}
      </Link>
    </Button>
  )
}

export function ContactCTA({ light, slug }: { light: boolean, slug?: string }) {
  return (
    <section className={cn('py-14 sm:py-18', light ? 'bg-paper' : 'bg-primary text-white **:focus-visible:outline-white')}>
      <div className="base-container flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div>
          <h2>想当面聊聊？</h2>
          <p className={cn('mt-4', !light && 'text-white')}>
            <span className="inline-block">南村、钟村、石壁均可面谈。</span>
            <span className="inline-block">到店前请先确认时间和地点。</span>
          </p>
        </div>
        <ConsultLink
          inverse={!light}
          slug={slug}
        />
      </div>
    </section>
  )
}
