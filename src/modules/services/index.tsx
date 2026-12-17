import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

import { Process } from '@/components/common/process'
import { ServiceGrid } from '@/components/common/service-grid'
import { otherTopics } from '@/constants/services'
import { contactHref } from '@/router/links'

export function Services() {
  return (
    <>
      <section className="base-container py-14 lg:py-18">
        <h2>选择服务方向</h2>
        <ServiceGrid directory />
        <section className="mt-16">
          <h2>更多业务咨询</h2>
          <p className="mt-3 mb-6">选择咨询主题，向顾问了解办理条件与服务范围。</p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 md:grid-cols-4">
            {otherTopics.map(item => (
              <Link
                className="flex min-h-12 items-center gap-3 interactive:text-primary"
                key={item.slug}
                to={contactHref(item.slug)}
              >
                {item.name}
                <ArrowRight size={16} />
              </Link>
            ))}
          </div>
        </section>
      </section>
      <Process />
    </>
  )
}
