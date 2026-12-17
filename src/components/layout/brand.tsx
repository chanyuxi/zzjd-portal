import { Link } from 'react-router'

import { SITE } from '@/constants/app'
import { cn } from '@/libs/utils'

export default function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      aria-label={`${SITE.name}首页`}
      className={cn(
        'inline-flex min-h-11 shrink-0 flex-col justify-center leading-tight font-semibold whitespace-nowrap',
        footer ? 'gap-2 text-[26px] lg:text-3xl' : 'gap-1 text-xl lg:text-[21px]',
      )}
      to="/"
    >
      {SITE.name}
      <small
        className={cn('leading-none font-semibold', footer ? 'text-sm lg:text-base' : 'text-xs lg:text-[13px]')}
        lang="en"
      >
        ZZJD GROUP
      </small>
    </Link>
  )
}
