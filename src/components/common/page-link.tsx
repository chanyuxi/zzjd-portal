import type { PropsWithChildren } from 'react'

import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

export function PageLink({ children, to }: PropsWithChildren<{ to: string }>) {
  return (
    <Link
      className="group flex items-center justify-between gap-2 border-t border-border py-4 interactive:text-primary"
      to={to}
    >
      {children}
      <ArrowRight
        className="text-primary transition-transform group-hover:translate-x-1"
        size={17}
      />
    </Link>
  )
}
