import { services } from '@/constants/services'
import { servicePath } from '@/router/links'

export const serviceLinks = services.map(({ name, slug }) => ({ name, path: servicePath(slug) }))
export const aboutLinks = [{ name: '集团介绍', path: '/about' }, { name: '资质核对指引', path: '/qualifications' }]
export const navigation = [
  { name: '首页', path: '/' },
  { links: [{ name: '全部服务', path: '/services' }, ...serviceLinks], name: '企业服务', path: '/services' },
  { links: aboutLinks, name: '关于我们', path: '/about' },
  { name: '办事指南', path: '/insights' },
  { name: '常见问题', path: '/faq' },
  { name: '联系我们', path: '/contact' },
]
