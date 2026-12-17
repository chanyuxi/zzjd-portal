import { assetUrl } from '@/router/assets'

export function Wordmark({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="60 80 440 400"
    >
      <use href={assetUrl('/brand.svg#wordmark')} />
    </svg>
  )
}
