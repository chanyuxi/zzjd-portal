import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

import { ConsultLink } from '@/components/common/consultation'
import { Wordmark } from '@/components/common/wordmark'
import { cn } from '@/libs/utils'

import Gallery from './gallery'
import Headline from './headline'
import PartnerCount from './partner-count'

export default function Hero() {
  return (
    <Gallery stats={<CompanyStats />}>
      <div className={cn(
        'base-container flex flex-col gap-5 self-center pt-7 pb-8',
        'sm:flex-row-reverse sm:items-start sm:justify-between sm:pt-16 sm:pb-10',
      )}
      >
        <Wordmark className="w-26 sm:mt-2 sm:w-32 md:w-36 lg:w-44" />
        <div className="max-w-2xl">
          <Headline />
          <p className="mt-4 mb-6 text-base text-balance text-white max-[380px]:text-[15px] sm:mt-6 sm:mb-8 sm:text-lg">
            在广州番禺，就近咨询工商与财税服务
          </p>
          <div className="flex flex-wrap items-center gap-5 sm:gap-8">
            <ConsultLink />
            <Link
              className="text-link text-white"
              to="/services"
            >
              了解企业服务
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </Gallery>
  )
}

function CompanyStats() {
  return (
    <dl className="flex items-center gap-7 text-sm sm:gap-10 sm:text-base">
      <div className="flex flex-col-reverse gap-2">
        <dt>广东门店</dt>
        <dd className="figures text-4xl leading-none font-semibold sm:text-5xl">
          7
          <span className="ml-1 text-base font-medium sm:text-xl">家</span>
        </dd>
      </div>
      <div className="flex flex-col-reverse gap-2 border-l border-white/40 pl-7 sm:pl-10">
        <dt>合作企业</dt>
        <dd className="figures text-4xl leading-none font-semibold sm:text-5xl">
          <PartnerCount />
        </dd>
      </div>
    </dl>
  )
}
