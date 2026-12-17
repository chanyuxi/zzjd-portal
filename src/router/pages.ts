import type { Guide } from '../constants/guides'
import type { Service } from '../constants/services'

import { SITE } from '../constants/app'
import { guides } from '../constants/guides'
import { services } from '../constants/services'

import { guidePath, servicePath } from './links'

const notFound = {
  description: '无法找到您访问的页面。您可以返回首页或浏览企业服务。',
  name: '页面未找到',
  path: '/404',
} as const

const pages = [
  {
    description:
      '广州番禺召之即到集团，在南村、钟村、石壁可咨询公司注册、记账交接、税务及经营许可。',
    name: '广州番禺工商财税与企业综合服务',
    path: '/',
  },
  {
    description: '按经营需求选择工商、财税、税务顾问、企业顾问、资质代办或注册地址服务。',
    intro: '按您当前要办的事，了解服务范围、沟通前的准备和办理流程。',
    name: '企业服务',
    path: '/services',
  },
  ...services.map(service => ({
    description: service.summary + service.scope,
    intro: service.summary,
    name: service.name,
    path: servicePath(service.slug),
    service,
    topic: service.slug,
  })),
  {
    description: '了解召之即到集团在广州番禺的线下门店、服务理念与交付流程。',
    intro: '在广州番禺，您可以就近咨询公司注册、记账交接和经营许可等问题。',
    name: '关于我们',
    path: '/about',
  },
  {
    description: '了解签约前如何核对服务主体、业务范围及相关资质。',
    intro: '召之即到集团是网站使用的品牌名称。签约前，请核实实际承接业务的企业及其资质。',
    name: '资质核对指引',
    path: '/qualifications',
  },
  {
    description: '查看企业注册、财务交接和专项咨询等常见问题的解答。',
    intro: '注册、记账与日常经营中的常见疑问。',
    name: '常见问题',
    path: '/faq',
  },
  {
    description: '通过电话、企业微信或邮件咨询召之即到集团，查看番禺南村、钟村和石壁的门店地址。',
    intro: '可通过电话、邮件或企业微信咨询。到店面谈请先电话确认。',
    name: '联系我们',
    path: '/contact',
  },
  { description: '用实例了解注册咨询、账务交接和服务报价该如何准备。', name: '办事指南', path: '/insights' },
  ...guides.map(guide => ({
    description: guide.summary,
    guide,
    name: guide.name,
    path: guidePath(guide.slug),
    topic: guide.service,
  })),
  {
    description: '了解访问网站、复制清单、联系顾问及打开地图时的信息使用情况。',
    name: '隐私说明',
    path: '/privacy',
  },
  {
    description: '了解网站资料的用途、咨询方式、服务范围及外部链接的使用说明。',
    name: '网站使用条款',
    path: '/terms',
  },
  {
    description: '按栏目查找召之即到集团的服务详情、办事指南、门店与联系信息。',
    name: '网站地图',
    path: '/sitemap',
  },
  notFound,
] as const

export type Page = (typeof pages)[number]
export type StaticPath = Exclude<Page, { guide: Guide } | { service: Service }>['path']

const pagesByPath = new Map<string, Page>(pages.map(page => [page.path, page]))
export const paths = pages.map(page => page.path)

export function breadcrumbs(page: Page) {
  const parent = page.path.slice(0, page.path.lastIndexOf('/'))
  const home = { name: '首页', path: '/' }
  return parent ? [home, resolvePage(parent), page] : [home, page]
}

export function pageTitle(page: Page) {
  return page.path === '/' ? `${SITE.name} - ${page.name}` : `${page.name} - ${SITE.name}`
}

export function resolvePage(pathname: string) {
  const path = pathname.replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/'
  return pagesByPath.get(path) ?? notFound
}
