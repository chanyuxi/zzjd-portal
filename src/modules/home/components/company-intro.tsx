import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

import { SITE } from '@/constants/app'
import { assetUrl } from '@/router/assets'

import { playOnceInView } from '../motion'

const playSkyline = playOnceInView(0.5)

export default function CompanyIntro() {
  return (
    <section className="relative isolate overflow-hidden bg-paper">
      <div
        className="home-skyline pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-28"
        ref={playSkyline}
      >
        <img
          alt=""
          className="absolute bottom-0 left-1/2 w-full max-w-344 -translate-x-1/2 translate-y-[5.5%] opacity-10 sm:w-[94%] sm:opacity-6"
          height="705"
          loading="lazy"
          src={assetUrl('/guangzhou.svg')}
          width="1750"
        />
      </div>
      <div className="base-container grid items-center gap-10 pt-16 pb-32 md:grid-cols-2 md:py-20 lg:gap-16 lg:py-24">
        <img
          alt=""
          className="w-full rounded-photo"
          height="733"
          loading="lazy"
          src={assetUrl('/images/towers-1100.webp')}
          width="1100"
        />
        <div>
          <h2>{SITE.name}</h2>
          <p className="my-5 leading-loose text-balance">准备租铺开店，想先确认地址能否登记？更换记账服务，担心交接有遗漏？您可以在南村、钟村或石壁就近与顾问面谈。</p>
          <Link
            className="text-link"
            to="/about"
          >
            了解集团
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}
