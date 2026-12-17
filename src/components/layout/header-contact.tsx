import { ArrowUpRight, Phone } from 'lucide-react'
import { Link } from 'react-router'

import { buttonVariants } from '@/components/ui/button'
import { contact } from '@/constants/contact'
import { cn } from '@/libs/utils'

export default function HeaderContact({ path }: { path: string }) {
  return (
    <div className="flex items-center gap-2 max-[380px]:gap-1 max-lg:ml-auto min-[1151px]:gap-6">
      <a
        aria-label={`拨打咨询电话 ${contact.phone}`}
        className={cn(
          'flex min-h-11 items-center justify-center gap-2 leading-tight font-medium max-[1151px]:w-11',
          'interactive:text-primary',
        )}
        href={contact.tel}
      >
        <Phone
          className="text-primary max-[1151px]:size-[21px]"
          size={18}
        />
        <span className="max-[1151px]:hidden">{contact.phone}</span>
      </a>
      <Link
        aria-current={path === '/contact' ? 'page' : undefined}
        className={buttonVariants({
          className: [
            'group focus-visible:outline-white max-[360px]:hidden',
            'max-[420px]:px-2 max-sm:gap-1 max-sm:px-3 max-sm:text-[13px] max-lg:px-4 max-lg:text-sm',
          ],
        })}
        to="/contact"
      >
        联系我们
        <ArrowUpRight
          className={cn(
            'transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
            'max-[420px]:hidden max-sm:size-[15px]',
          )}
          size={18}
        />
      </Link>
    </div>
  )
}
