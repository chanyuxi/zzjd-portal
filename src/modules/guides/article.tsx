import type { Guide } from '@/constants/guides'

import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'

import { PageLink } from '@/components/common/page-link'
import { SITE } from '@/constants/app'
import { servicePath } from '@/router/links'
import { resolvePage } from '@/router/pages'

export function GuideArticle({ guide }: { guide: Guide }) {
  const service = resolvePage(servicePath(guide.service))
  return (
    <div className="base-container grid items-start gap-10 section-spacing md:grid-cols-[2.5fr_1fr] lg:gap-16">
      <article className="reading">
        <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-secondary-foreground md:gap-x-6 md:text-sm">
          <span>
            来源 ·
            {SITE.name}
            网站
          </span>
          <span>
            发布于
            {' '}
            <time dateTime={guide.published}>{guide.published}</time>
          </span>
          {guide.updated !== guide.published && (
            <span>
              更新于
              {' '}
              <time dateTime={guide.updated}>{guide.updated}</time>
            </span>
          )}
        </div>
        {guide.sections.map(([title, body]) => (
          <section
            className="mt-9 md:mt-11"
            key={title}
          >
            <h2>{title}</h2>
            <p>{body}</p>
          </section>
        ))}
        <section className="mt-9 border-y border-border bg-paper p-5 md:mt-11 md:px-8 md:py-6">
          <h2>咨询示例</h2>
          <p className="text-foreground">
            “
            {guide.example}
            ”
          </p>
        </section>
        <Link
          className="text-link mt-5"
          to="/insights"
        >
          <ArrowLeft size={17} />
          返回办事指南
        </Link>
      </article>
      <aside className="grid grid-cols-2 gap-x-6 md:block">
        <h2 className="col-span-full mb-4 font-sans text-xl font-semibold">下一步</h2>
        <PageLink to={service.path}>
          了解
          {service.name}
        </PageLink>
        <PageLink to="/faq">查看常见问题</PageLink>
      </aside>
    </div>
  )
}
