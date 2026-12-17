import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'

import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select'
import { otherTopics, services } from '@/constants/services'

import CopyButton from './copy-button'

const topics = [...services, ...otherTopics]
const groups = [
  { items: services, label: '企业服务' },
  { items: otherTopics, label: '更多业务咨询' },
]

export default function Checklist() {
  const [params] = useSearchParams()
  const [selection, setSelection] = useState(params.get('service'))
  const topic = topics.find(item => item.slug === selection)
  const service = topic && 'preparation' in topic ? topic : undefined
  const notes = [
    ['先说明情况', service?.preparation ?? '企业所在地区、目前的经营情况、想办的事和希望办完的时间。'],
    ['想问顾问', service?.question ?? '这件事需要哪些服务？先办哪一项？'],
    ['委托前核对', '由谁承接、双方如何分工、费用怎么算、预计何时交付。'],
  ]
  const summary = [
    `咨询方向：${topic?.name ?? '企业综合服务'}`,
    ...notes.map(([title, body]) => `${title}：${body}`),
  ]

  return (
    <section
      className="base-container py-14 sm:py-18"
      id="checklist"
      tabIndex={-1}
    >
      <h2>咨询准备清单</h2>
      <div className="mt-7 grid items-center gap-3 md:detail-row">
        <label htmlFor="service">您需要哪方面的帮助？</label>
        <Select
          onValueChange={setSelection}
          value={topic?.slug ?? 'general'}
        >
          <SelectTrigger
            className="sm:max-w-md"
            data-value={topic?.slug ?? 'general'}
            id="service"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="general">暂未确定</SelectItem>
            {groups.map(group => (
              <SelectGroup key={group.label}>
                <SelectLabel>{group.label}</SelectLabel>
                {group.items.map(item => (
                  <SelectItem
                    key={item.slug}
                    value={item.slug}
                  >
                    {item.name}
                  </SelectItem>
                ))}
              </SelectGroup>
            ))}
          </SelectContent>
        </Select>
      </div>
      <dl
        aria-live="polite"
        className="my-8 divide-y divide-border border-y border-border"
      >
        {notes.map(([title, body]) => (
          <div
            className="grid items-baseline gap-2 py-5 sm:py-6 md:detail-row"
            key={title}
          >
            <dt className="font-semibold">{title}</dt>
            <dd className="text-pretty text-secondary-foreground">{body}</dd>
          </div>
        ))}
      </dl>
      <CopyButton
        key={topic?.slug ?? 'general'}
        label="复制清单"
        text={summary.join('\n')}
        variant="outline"
      />
      <p className="mt-4 text-sm">清单仅在本机生成，不会自动发送。初次联系请勿提供证件、密码、银行账号或财务资料。</p>
      <Link
        className="text-link"
        to="/privacy"
      >
        查看隐私说明
        <ArrowUpRight size={16} />
      </Link>
    </section>
  )
}
