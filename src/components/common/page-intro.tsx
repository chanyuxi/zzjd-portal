import type { Page } from '@/router/pages'

import { ArrowDown, ChevronRight } from 'lucide-react'
import { Link } from 'react-router'

import { breadcrumbs } from '@/router/pages'

import { ConsultLink } from './consultation'

export function PageIntro({ page }: { page: Page }) {
  const intro = ('intro' in page && page.intro) || page.description
  return (
    <section className="bg-primary pt-4 pb-12 text-white **:focus-visible:outline-white sm:pt-5 sm:pb-16 lg:pt-6 lg:pb-18">
      <div className="base-container">
        <nav
          aria-label="面包屑导航"
          className="mb-6 flex items-center gap-1 text-sm sm:mb-9 sm:gap-2 lg:mb-11"
        >
          {breadcrumbs(page).slice(0, -1).map(item => (
            <Link
              className="inline-flex min-h-11 items-center gap-1 whitespace-nowrap text-white sm:gap-2 interactive:underline"
              key={item.path}
              to={item.path}
            >
              {item.name}
              <ChevronRight size={15} />
            </Link>
          ))}
          <span
            aria-current="page"
            className="truncate font-medium"
          >
            {page.name}
          </span>
        </nav>
        <div className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center lg:gap-12">
          <div className="min-w-0">
            <h1 className="max-[360px]:text-[2rem]">
              {page.name.split(/(?<=，)/).map(phrase => (
                <span
                  className="inline-block max-w-full"
                  key={phrase}
                >
                  {phrase}
                </span>
              ))}
            </h1>
            <p className="mt-5 max-w-3xl text-white sm:mt-6 sm:text-lg">
              {intro.split(/(?<=[，、。])/).map(phrase => (
                <span
                  className="inline-block max-w-full"
                  key={phrase}
                >
                  {phrase}
                </span>
              ))}
            </p>
          </div>
          {page.path === '/contact' && (
            <a
              className="text-link shrink-0 text-white"
              href="#checklist"
            >
              准备咨询清单
              <ArrowDown size={18} />
            </a>
          )}
          {'topic' in page && (
            <ConsultLink
              inverse
              slug={page.topic}
            />
          )}
        </div>
      </div>
    </section>
  )
}
