import { ArrowUpRight, ClipboardCheck, FileText, MessagesSquare, Store } from 'lucide-react'
import { Link } from 'react-router'

import { cn } from '@/libs/utils'

const principles = [
  { detail: '南村 · 钟村 · 石壁', icon: Store, name: '番禺门店', path: '/contact#offices' },
  { detail: '先说想办的事', icon: MessagesSquare, name: '需求沟通' },
  { detail: '签约前逐项核对', icon: FileText, name: '收费明细' },
  { detail: '按约定核对进度', icon: ClipboardCheck, name: '交付安排' },
]

export default function ServicePrinciples() {
  return (
    <section
      aria-label="服务原则"
      className="bg-primary py-9 text-white **:focus-visible:outline-white lg:py-11"
    >
      <ul className="base-container grid grid-cols-2 gap-y-8 lg:grid-cols-4">
        {principles.map(({ detail, icon: Icon, name, path }) => (
          <li
            className={cn(
              'flex flex-col items-center gap-2 text-center lg:flex-row lg:gap-4 lg:text-left',
              'lg:not-first:border-l lg:not-first:border-white/30 lg:not-first:pl-5 xl:not-first:pl-10',
            )}
            key={name}
          >
            <Icon
              className="size-6 sm:size-7"
              size={28}
              strokeWidth={1.5}
            />
            <div>
              <strong className="block leading-7 font-semibold sm:text-lg">
                {path
                  ? (
                      <Link
                        className="relative -my-2 inline-flex min-h-11 items-center gap-1 interactive:underline"
                        to={path}
                      >
                        {name}
                        <ArrowUpRight
                          className="max-lg:absolute max-lg:-right-5"
                          size={16}
                        />
                      </Link>
                    )
                  : name}
              </strong>
              <p className="mt-1 text-[13px] text-white sm:text-sm">{detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
