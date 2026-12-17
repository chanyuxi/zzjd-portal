import type { PropsWithChildren, Ref } from 'react'

import { ArrowRight } from 'lucide-react'

const steps = [
  ['说明需求', '说说经营情况和想办的事。'],
  ['制定方案', '核对材料、费用和预计时间。'],
  ['签约办理', '核对签约主体，按分工办理。'],
  ['交付与跟进', '核对交付清单，确认后续安排。'],
]

export function Process({ children, listRef }: PropsWithChildren<{ listRef?: Ref<HTMLOListElement> }>) {
  return (
    <section className="bg-primary text-white">
      <div className="base-container section-spacing">
        {children ?? <h2>服务流程</h2>}
        <ol
          aria-label="服务流程"
          className="mt-10 grid gap-x-6 gap-y-9 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4"
          ref={listRef}
        >
          {steps.map(([name, detail], index) => (
            <li
              className="grid grid-cols-[2.5rem_1fr] gap-x-3 gap-y-2 sm:block"
              key={name}
            >
              <div
                aria-hidden="true"
                className="row-span-2 flex items-start justify-between figures text-2xl leading-tight font-medium sm:mb-5 sm:items-center"
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                {index !== steps.length - 1 && (
                  <ArrowRight
                    className="hidden lg:block"
                    size={16}
                  />
                )}
              </div>
              <h3 className="text-xl">{name}</h3>
              <p className="text-[15px] text-white sm:mt-3">{detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
