import type { Service } from '@/constants/services'

import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

import { services } from '@/constants/services'
import { cn } from '@/libs/utils'
import { servicePath } from '@/router/links'

export function Questions({ items }: { items?: readonly Service[] }) {
  const Heading = items ? 'h3' : 'h2'
  return (
    <div className={cn('grid gap-x-12 gap-y-7 lg:gap-x-20', !items && 'md:grid-cols-2 md:gap-y-10')}>
      {(items ?? services).map(({ answer, name, question, slug }) => (
        <article
          className="flex flex-col items-start border-t border-border pt-6 sm:pt-8"
          key={slug}
        >
          <Heading className="font-sans text-lg leading-relaxed font-semibold sm:text-xl">{question}</Heading>
          <p className="mt-3 max-w-3xl flex-1 leading-loose">{answer}</p>
          {items?.length !== 1 && (
            <Link
              className="text-link mt-3"
              to={servicePath(slug)}
            >
              了解
              {name}
              <ArrowRight size={16} />
            </Link>
          )}
        </article>
      ))}
    </div>
  )
}

export function QuestionSection({ items }: { items: readonly Service[] }) {
  return (
    <section className="base-container grid items-start gap-7 section-spacing lg:grid-cols-[1fr_2.25fr] lg:gap-12">
      <div className="flex items-center justify-between gap-3 lg:flex-col lg:items-start lg:gap-5 lg:pt-5">
        <h2>常见问题</h2>
        <Link
          className="text-link"
          to="/faq"
        >
          全部问题
          <ArrowRight size={18} />
        </Link>
      </div>
      <Questions items={items} />
    </section>
  )
}
