import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import { Link, useLocation } from 'react-router'

import { contact } from '@/constants/contact'
import { cn } from '@/libs/utils'

import Brand from './brand'
import { aboutLinks, serviceLinks } from './navigation'

const linkClass = 'flex min-h-11 w-fit items-center gap-2.5 interactive:text-white interactive:underline'
const registration = new Set(['/services/business-registration', '/services/licensing', '/services/registered-address'])
const groups = [
  { links: serviceLinks.filter(link => registration.has(link.path)), title: '工商与资质' },
  { links: serviceLinks.filter(link => !registration.has(link.path)), title: '财税与顾问' },
  {
    links: [...aboutLinks, { name: '联系我们', path: '/contact' }, { name: '门店地址', path: '/contact#offices' }],
    title: '关于我们',
  },
  {
    links: [
      { name: '办事指南', path: '/insights' },
      { name: '常见问题', path: '/faq' },
      { name: '咨询清单', path: '/contact#checklist' },
      { name: '企业微信', path: '/contact#wechat' },
    ],
    title: '咨询与帮助',
  },
]

export default function Footer({ highlightContact }: { highlightContact: boolean }) {
  const details = <FooterContact highlightContact={highlightContact} />

  return (
    <footer className="bg-brand-dark text-sm text-footer-copy **:focus-visible:outline-white">
      {highlightContact && <div className="bg-primary">{details}</div>}
      <div className="base-container">
        <div className={cn(
          'grid grid-cols-2 gap-x-6 gap-y-11 pt-14 pb-12 sm:grid-cols-4 sm:pt-20 sm:pb-18 lg:gap-x-10 xl:gap-x-14',
          !highlightContact && 'lg:grid-cols-[1.8fr_repeat(4,1fr)]',
        )}
        >
          {!highlightContact && details}
          {groups.map(group => (
            <div
              className="grid content-start gap-1"
              key={group.title}
            >
              <h2 className="mb-3 font-sans text-base leading-normal font-semibold text-white sm:mb-4">{group.title}</h2>
              {group.links.map(link => (
                <Link
                  className={linkClass}
                  key={link.path}
                  to={link.path}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <FooterLinks />
      </div>
    </footer>
  )
}

function FooterContact({ highlightContact }: { highlightContact: boolean }) {
  return (
    <div className={cn(
      'grid content-start gap-6 sm:items-center sm:justify-between',
      highlightContact
        ? 'base-container py-14 text-base text-white sm:grid-cols-2 md:grid-cols-[auto_auto_auto] md:py-16'
        : 'max-lg:col-span-full max-lg:border-b max-lg:border-white/15 max-lg:pb-10 sm:max-lg:grid-cols-[auto_auto]',
    )}
    >
      <div>
        <div className="flex text-white"><Brand footer /></div>
        <p className="mt-4 text-[15px] text-inherit">广州番禺 · 工商与财税咨询</p>
      </div>
      <div className="grid gap-1 text-base font-medium text-white">
        <a
          className={linkClass}
          href={contact.tel}
        >
          <Phone size={18} />
          {contact.phone}
        </a>
        <a
          className={linkClass}
          href={`mailto:${contact.email}`}
        >
          <Mail size={18} />
          {contact.email}
        </a>
      </div>
      {highlightContact && (
        <Link
          className={cn(linkClass, 'max-md:col-span-full')}
          to="/contact#offices"
        >
          <MapPin size={16} />
          查看番禺门店地址
        </Link>
      )}
    </div>
  )
}

function FooterLinks() {
  const { search } = useLocation()

  return (
    <div className={cn(
      'grid grid-cols-[1fr_auto] items-center gap-2 border-t border-white/15',
      'py-5 text-[13px] sm:flex sm:justify-between sm:py-6 sm:text-sm',
    )}
    >
      <span className="inline-flex items-center gap-2 max-sm:text-xs">
        <MapPin
          className="max-[360px]:hidden"
          size={15}
        />
        {' '}
        广州番禺 · 南村 / 钟村 / 石壁
      </span>
      <nav
        aria-label="网站信息"
        className="col-span-full row-start-1 flex gap-6"
      >
        <Link
          className={linkClass}
          to="/privacy"
        >
          隐私说明
        </Link>
        <Link
          className={linkClass}
          to="/terms"
        >
          使用条款
        </Link>
        <Link
          className={linkClass}
          to="/sitemap"
        >
          网站地图
        </Link>
      </nav>
      <Link
        className={linkClass}
        to={{ hash: '#top', search }}
      >
        返回顶部
        <ArrowUp size={16} />
      </Link>
    </div>
  )
}
