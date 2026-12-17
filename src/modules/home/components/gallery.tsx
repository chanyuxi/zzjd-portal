import type { PropsWithChildren, ReactNode } from 'react'

import { useEffect, useRef, useState } from 'react'

import { Button } from '@/components/ui/button'
import { cn } from '@/libs/utils'
import { assetUrl } from '@/router/assets'

import GalleryControls from './gallery-controls'
import { HeroMotionContext } from './hero-motion'

const photos = [
  { alt: '仰望蓝天下的广州国际金融中心与周边写字楼', file: 'guangzhou' },
  { alt: '玻璃会议室旁的走廊（示意）', file: 'hall' },
  { alt: '自然光下的会议长桌与红色座椅（示意）', file: 'meeting' },
]

const reducedMotion = '(prefers-reduced-motion: reduce)'
const interval = 6000

export default function Gallery({ children, stats }: PropsWithChildren<{ stats: ReactNode }>) {
  const gallery = useRef<HTMLElement>(null)
  const [index, setIndex] = useState(0)
  const [reduced, setReduced] = useState(() => window.matchMedia(reducedMotion).matches)
  const [playing, setPlaying] = useState(!reduced)
  const [visible, setVisible] = useState(!document.hidden)
  const [failed, setFailed] = useState<number[]>([])
  const unavailable = failed.includes(index)

  useEffect(() => {
    const media = window.matchMedia(reducedMotion)
    function pauseIfNeeded() {
      setReduced(media.matches)
      if (media.matches) setPlaying(false)
    }
    let inView = true
    function updateVisibility() {
      setVisible(inView && !document.hidden)
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = Boolean(entry?.isIntersecting)
      updateVisibility()
    })
    observer.observe(gallery.current!)
    document.addEventListener('visibilitychange', updateVisibility)
    media.addEventListener('change', pauseIfNeeded)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', updateVisibility)
      media.removeEventListener('change', pauseIfNeeded)
    }
  }, [])

  useEffect(() => {
    if (!playing || !visible || unavailable) return
    const timer = window.setInterval(() => {
      setIndex(current => (current + 1) % photos.length)
    }, interval)
    return () => window.clearInterval(timer)
  }, [playing, unavailable, visible])

  function step(delta: number) {
    setPlaying(false)
    setIndex(current => (current + delta + photos.length) % photos.length)
  }

  const animate = playing && visible && !reduced

  return (
    <section
      className={cn(
        'relative isolate grid min-h-[clamp(436px,66svh,584px)] grid-rows-[1fr_auto] bg-brand-dark',
        'text-white **:focus-visible:outline-white',
        'sm:min-h-[clamp(496px,68svh,720px)]',
      )}
      onFocus={(event) => {
        if (event.target.matches(':focus-visible') && !event.currentTarget.contains(event.relatedTarget)) setPlaying(false)
      }}
      ref={gallery}
    >
      <HeroMotionContext value={animate}>{children}</HeroMotionContext>
      <div className="absolute inset-0 -z-10 opacity-39">
        {photos.map((photo, i) => !failed.includes(i) && (
          <img
            alt={photo.alt}
            aria-hidden={index !== i}
            className={cn(
              'absolute inset-0 size-full object-cover transition-opacity',
              photo.file === 'guangzhou' ? 'object-[70%_28%]' : 'object-[center_56%]',
              index === i ? 'z-10 opacity-100 duration-700' : 'opacity-0 delay-700 duration-0',
            )}
            fetchPriority={i === 0 ? 'high' : 'low'}
            height="1068"
            key={photo.file}
            onError={() => setFailed(previous => [...previous, i])}
            sizes="100vw"
            src={assetUrl(`/images/${photo.file}-1600.webp`)}
            srcSet={`${assetUrl(`/images/${photo.file}-800.webp`)} 800w, ${assetUrl(`/images/${photo.file}-1600.webp`)} 1600w`}
            width="1600"
          />
        ))}
      </div>
      {unavailable && (
        <div
          className="base-container flex items-center gap-3"
          role="status"
        >
          <p className="text-white">图片暂时无法加载</p>
          <Button
            className="text-link text-white"
            onClick={() => setFailed(previous => previous.filter(item => item !== index))}
            size="link"
            type="button"
            variant="bare"
          >
            重新加载
          </Button>
        </div>
      )}
      <div className="base-container flex flex-wrap items-end justify-between gap-y-3 pb-4 sm:pb-9">
        <HeroMotionContext value={animate}>{stats}</HeroMotionContext>
        <GalleryControls
          count={photos.length}
          index={index}
          onStep={step}
          onToggle={() => setPlaying(current => !current)}
          playing={playing}
        />
      </div>
    </section>
  )
}
