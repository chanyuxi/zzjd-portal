import type { PropsWithChildren } from 'react'

import { PageLink } from '@/components/common/page-link'
import { cn } from '@/libs/utils'
import { paths, resolvePage } from '@/router/pages'

export function Privacy() {
  return (
    <Notice path="/privacy">
      <h2>浏览网站</h2>
      <p>本说明适用于当前网站的浏览和咨询准备功能。打开页面时，浏览器会向网站服务器请求页面、图片和字体。服务器可能记录访问时间、网络地址和请求的网址。请勿把个人信息写进网址。</p>
      <p>本站页面没有接入访问统计、广告跟踪或在线客服插件，也没有设置用于追踪访客的 Cookie。</p>
      <h2>选择和复制清单</h2>
      <p>从服务或指南页面进入时，网址可能带有业务类别。选择其他类别后，页面在当前浏览器内更新清单，不会向顾问提交。只有点击复制按钮后，页面才会尝试将号码或清单写入您的剪贴板。</p>
      <h2>电话、邮件与企业微信</h2>
      <p>点击电话或邮箱会尝试打开设备上的相应应用。查看二维码只会显示本站图片。拨打电话、发送邮件或扫码添加顾问后，对方可能收到您的号码、邮箱或账号资料，以及您主动提供的内容。</p>
      <p>初次联系请简要说明需求。提交证件或财务资料前，请先向接收方确认用途、保管期限和删除方式。</p>
      <h2>查看门店位置</h2>
      <p>点击门店地址后，浏览器会在新窗口打开高德地图，并使用所选门店地址和城市进行搜索。本站无需获取您的当前位置。是否向地图应用授权定位由您决定。</p>
      <h2>咨询与反馈</h2>
      <p>如需了解信息使用情况，或希望查询、更正、删除您向顾问提供的资料，请通过联系我们页面的电话或邮箱说明联系时间和所用渠道，方便核对。</p>
    </Notice>
  )
}

export function Terms() {
  return (
    <Notice path="/terms">
      <h2>网站资料的用途</h2>
      <p>本站介绍企业服务，提供咨询准备清单和门店联系信息。办事指南中的场景和对话是沟通示例。具体材料、办理条件和时间需结合业务情况及受理地点核对。</p>
      <h2>咨询与委托</h2>
      <p>查看指南、复制清单或联系顾问不会在本站生成订单、预约或付款。委托前，请核对签约主体和相关资质，并与顾问确认工作范围、收费项目、交付内容与预计时间。</p>
      <h2>门店与外部服务</h2>
      <p>到店前请先确认地址和接待时间。地图搜索结果由地图服务提供方展示。使用地图、企业微信和邮件等服务时，请留意相应应用的使用说明和隐私设置。</p>
      <h2>资料更正</h2>
      <p>如果发现页面信息有误或链接无法使用，请通过联系我们页面告知页面名称和具体问题。反馈时请勿附带身份证件、密码或财务原件。</p>
    </Notice>
  )
}

function LinkList({ links }: { links: string[] }) {
  return (
    <>
      {links.map(path => (
        <PageLink
          key={path}
          to={path}
        >
          {path === '/' ? '首页' : resolvePage(path).name}
        </PageLink>
      ))}
    </>
  )
}

function Notice({ children, path }: PropsWithChildren<{ path: string }>) {
  return (
    <div className="base-container grid items-start gap-10 section-spacing md:grid-cols-[2.5fr_1fr] lg:gap-16">
      <article className="reading">{children}</article>
      <aside className="grid grid-cols-2 gap-x-6 md:block">
        <h2 className="col-span-full mb-4 font-sans text-xl font-semibold">相关信息</h2>
        <LinkList links={['/privacy', '/terms', '/qualifications', '/contact'].filter(link => link !== path)} />
      </aside>
    </div>
  )
}

const sections = [
  { links: ['/', '/about', '/qualifications', '/contact'], name: '认识召之即到' },
  { links: paths.filter(path => path === '/services' || path.startsWith('/services/')), name: '企业服务' },
  { links: ['/faq', ...paths.filter(path => path === '/insights' || path.startsWith('/insights/'))], name: '咨询准备' },
  { links: ['/privacy', '/terms'], name: '网站信息' },
]

export function SiteMap() {
  return (
    <div className={cn(
      'base-container grid gap-8 section-spacing md:grid-cols-2 md:gap-x-(--column-space) md:gap-y-14',
      'lg:grid-cols-[1fr_1fr_1.6fr_1fr] lg:gap-x-10',
    )}
    >
      {sections.map(section => (
        <section key={section.name}>
          <h2 className="mb-4 font-sans text-(length:--title-small) leading-normal font-semibold">{section.name}</h2>
          <LinkList links={section.links} />
        </section>
      ))}
    </div>
  )
}
