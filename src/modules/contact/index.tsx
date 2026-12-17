import { ArrowUpRight, Mail, MapPin, MessageCircleMore, Phone } from 'lucide-react'

import { contact } from '@/constants/contact'

import Checklist from './checklist'
import CopyButton from './copy-button'
import WechatCode from './wechat-code'

const channels = [
  { copy: '复制号码', href: contact.tel, icon: Phone, label: '咨询电话', value: contact.phone },
  { copy: '复制邮箱', href: `mailto:${contact.email}`, icon: Mail, label: '电子邮箱', value: contact.email },
]
const rowClass = 'grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 border-t border-border py-4 last:border-b md:detail-row'
const labelClass = 'inline-flex items-center gap-3 font-semibold sm:text-lg [&_svg]:text-primary'
const detailClass = 'max-md:col-span-full max-md:row-start-2'

export default function Contact() {
  return (
    <div className="[&_h2]:font-sans [&_h2]:text-2xl [&_h2]:font-semibold sm:[&_h2]:text-[28px]">
      <div className="base-container py-14 sm:py-18">
        <section>
          <h2 className="mb-6">联系门店</h2>
          {channels.map(({ copy, href, icon: Icon, label, value }) => (
            <div
              className={rowClass}
              key={label}
            >
              <strong className={labelClass}>
                <Icon size={20} />
                {label}
              </strong>
              <a
                className={`${detailClass} inline-flex min-h-11 w-fit items-center figures text-lg font-medium interactive:text-primary`}
                href={href}
              >
                {value}
              </a>
              <CopyButton
                label={copy}
                text={href === contact.tel ? value.replaceAll('-', '') : value}
              />
            </div>
          ))}
          <div className={rowClass}>
            <strong className={labelClass}>
              <MessageCircleMore size={20} />
              企业微信
            </strong>
            <span className={`${detailClass} text-secondary-foreground`}>微信扫码添加顾问</span>
            <WechatCode />
          </div>
        </section>
        <section
          className="mt-14 sm:mt-16"
          id="offices"
          tabIndex={-1}
        >
          <h2>番禺门店地址</h2>
          <p className="mt-3 mb-6">到店前请先电话确认接待地点与时间。</p>
          {contact.addresses.map(({ address, name }) => (
            <a
              className={`${rowClass} interactive:text-primary`}
              href={`https://uri.amap.com/search?keyword=${encodeURIComponent(address)}&city=440100`}
              key={address}
              rel="noopener noreferrer"
              target="_blank"
            >
              <strong className={labelClass}>
                <MapPin size={20} />
                {name}
              </strong>
              <span className={`${detailClass} text-[15px] text-pretty text-secondary-foreground md:text-base`}>{address}</span>
              <small className="inline-flex min-h-11 items-center gap-1 text-sm whitespace-nowrap text-primary">
                在高德地图查看
                <ArrowUpRight size={14} />
                <span className="sr-only">（新窗口打开）</span>
              </small>
            </a>
          ))}
        </section>
      </div>
      <div className="bg-paper">
        <Checklist />
      </div>
    </div>
  )
}
