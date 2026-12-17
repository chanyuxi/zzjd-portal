import type { Service } from '@/constants/services'

import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import { Process } from '@/components/common/process'
import { QuestionSection } from '@/components/common/questions'
import { guides } from '@/constants/guides'
import { services } from '@/constants/services'
import { guidePath, servicePath } from '@/router/links'

import { details } from './details'

export function ServiceDetail({ service }: { service: Service }) {
  const detail = details[service.slug]
  const guide = guides.find(item => item.service === service.slug)

  return (
    <>
      <section className="base-container py-14 sm:py-20">
        <h2>{detail.heading}</h2>
        <p className="mt-5 max-w-3xl leading-loose">
          适合
          {service.audience}
          {service.scope}
        </p>
        <dl className="mt-10 grid gap-8 md:grid-cols-3 lg:mt-14 lg:gap-14">
          {detail.situations.map(([title, description]) => (
            <div key={title}>
              <dt className="text-xl font-semibold">{title}</dt>
              <dd className="mt-3 leading-loose text-pretty text-secondary-foreground">{description}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="bg-paper">
        <div className="base-container grid gap-9 py-14 md:grid-cols-2 md:gap-(--column-space) md:py-18">
          <div>
            <h2>咨询前准备</h2>
            <p className="mt-5 leading-loose">{service.preparation}</p>
            <p className="mt-3">初次沟通只需概述情况，请勿发送证件照片、账户密码或财务原件。</p>
            {guide && (
              <Link
                className="text-link mt-4"
                to={guidePath(guide.slug)}
              >
                {guide.name}
                <ArrowRight size={16} />
              </Link>
            )}
          </div>
          <div className="self-center">
            <h3 className="text-base text-primary">咨询示例</h3>
            <blockquote className="mt-4 text-lg leading-loose text-pretty sm:text-xl">
              “
              {detail.example}
              ”
            </blockquote>
          </div>
        </div>
      </section>
      <Process />
      <section className="base-container grid gap-9 pt-14 md:grid-cols-2 md:gap-(--column-space) md:pt-20">
        <div>
          <h2 className="font-sans text-2xl font-semibold">核对费用与周期</h2>
          <p className="mt-4 leading-loose">{detail.fees}</p>
          <p className="mt-3 leading-loose">请区分顾问反馈时间和实际办结时间。资料补充、第三方配合及审批进度都可能影响安排。</p>
        </div>
        <div>
          <h2 className="font-sans text-2xl font-semibold">确认交付内容</h2>
          <p className="mt-4 leading-loose">{detail.handover}</p>
          <Link
            className="text-link mt-3"
            to="/qualifications"
          >
            查看签约主体与资质核对指引
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <QuestionSection items={[service]} />
      <aside className="base-container pb-14 sm:pb-18">
        <h2 className="mb-5 font-sans text-xl font-semibold">其他企业服务</h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3 lg:flex lg:justify-between">
          {services.filter(item => item !== service).map(item => (
            <Link
              className="group inline-flex min-h-11 items-center gap-2 text-[15px] interactive:text-primary"
              key={item.slug}
              to={servicePath(item.slug)}
            >
              {item.name}
              <ArrowUpRight
                className="text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                size={16}
              />
            </Link>
          ))}
        </div>
      </aside>
    </>
  )
}
