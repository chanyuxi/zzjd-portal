import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

import { Process } from '@/components/common/process'
import { Wordmark } from '@/components/common/wordmark'
import { SITE } from '@/constants/app'
import { cn } from '@/libs/utils'
import { assetUrl } from '@/router/assets'

export function About() {
  return (
    <>
      <section className="base-container pb-14 sm:py-18">
        <Storefront />
        <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
          <div className="reading">
            <h2>{SITE.name}</h2>
            <p>召之即到集团面向广州番禺的创业者和经营者，提供公司起名、企业注册、代理记账咨询及企业顾问等服务。您可以在南村、钟村或石壁就近与顾问面谈。</p>
            <h2>委托前先谈清哪些事？</h2>
            <p>先说明您要办的事和已有的材料。签约前，请核对由哪家公司承接、双方各自负责什么、费用怎么算，以及何时能收到哪些材料。</p>
            <Link
              className="text-link mt-5"
              to="/qualifications"
            >
              查看资质核对指引
              <ArrowRight size={18} />
            </Link>
          </div>
          <img
            alt=""
            className="rounded-photo"
            height="733"
            loading="lazy"
            src={assetUrl('/images/towers-1100.webp')}
            width="1100"
          />
        </div>
      </section>
      <Process />
    </>
  )
}

export function Qualifications() {
  return (
    <section className="reading base-container section-spacing">
      <h2>核对签约主体</h2>
      <p>向服务方索取营业执照，核对企业全称、统一社会信用代码，以及协议上的签约主体。请勿仅凭品牌名称判断服务主体。</p>
      <h2>核对具体服务</h2>
      <p>咨询代理记账、涉税服务等事项时，请结合具体业务确认承接主体的相应资格，并核对相关证照的持有人、业务范围和有效期。</p>
      <Link
        className="text-link mt-5"
        to="/services"
      >
        查看服务范围
        <ArrowRight size={18} />
      </Link>
    </section>
  )
}

function Storefront() {
  return (
    <div className={cn(
      'mb-12 grid grid-cols-[24%_1fr] items-center overflow-hidden bg-brand-dark',
      'bg-[repeating-linear-gradient(90deg,transparent_0_4px,rgba(255,255,255,0.035)_4px_5px)]',
      'py-5 text-white max-sm:-mx-5 sm:rounded-photo sm:py-7 lg:py-10',
    )}
    >
      <Wordmark className="mx-auto w-3/4 max-w-36 sm:w-1/2" />
      <div className={cn(
        'flex flex-col items-center gap-3 bg-primary px-3 py-4 sm:mr-6 sm:flex-row sm:gap-6 sm:px-6',
        'sm:py-5 lg:mr-10 lg:px-10',
      )}
      >
        <strong className={cn(
          'font-sans text-2xl leading-tight font-semibold whitespace-nowrap',
          'min-[400px]:text-3xl sm:flex-1 sm:text-center sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl',
        )}
        >
          {SITE.name}
        </strong>
        <span className={cn(
          'flex gap-2 text-xs leading-normal font-medium whitespace-nowrap max-[360px]:gap-1 sm:flex-col',
          'sm:gap-0.5 sm:text-sm lg:gap-1 lg:text-base',
        )}
        >
          <span>高端税务</span>
          <span>企业顾问</span>
          <span>工商财税</span>
        </span>
      </div>
    </div>
  )
}
