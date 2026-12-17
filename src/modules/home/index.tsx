import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

import { Process } from '@/components/common/process'
import { QuestionSection } from '@/components/common/questions'
import { ServiceGrid } from '@/components/common/service-grid'
import { services } from '@/constants/services'

import CompanyIntro from './components/company-intro'
import Hero from './components/hero'
import ServicePrinciples from './components/service-principles'
import { playOnceInView } from './motion'

import './motion.css'

const playProcess = playOnceInView(0.6)

export default function Home() {
  return (
    <>
      <Hero />
      <ServicePrinciples />
      <section className="base-container section-spacing">
        <div className="mb-7 flex items-center justify-between gap-3 sm:mb-10">
          <h2>企业服务</h2>
          <Link
            className="text-link"
            to="/services"
          >
            浏览全部服务
            <ArrowRight size={18} />
          </Link>
        </div>
        <ServiceGrid />
      </section>
      <Process listRef={playProcess}>
        <div className="grid items-center gap-5 md:grid-cols-[auto_1fr] md:gap-12 lg:gap-24">
          <h2>从初次咨询到交付</h2>
          <p className="text-balance text-white">以公司注册为例，先了解经营项目与选址，再核对材料、费用和办理时间。</p>
        </div>
      </Process>
      <CompanyIntro />
      <QuestionSection items={services.slice(0, 3)} />
    </>
  )
}
