import { Link } from 'react-router'

import { buttonVariants } from '@/components/ui/button'

export function NotFound() {
  return (
    <section className="reading base-container section-spacing">
      <h1>404 · 未找到此页面</h1>
      <p>请检查网址，或从以下入口继续浏览。</p>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <Link
          className={buttonVariants()}
          to="/"
        >
          返回首页
        </Link>
        <Link
          className={buttonVariants({ variant: 'outline' })}
          to="/services"
        >
          企业服务
        </Link>
        <Link
          className="text-link"
          to="/contact"
        >
          联系我们
        </Link>
      </div>
    </section>
  )
}
