import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/libs/utils'

const controlClass = cn(
  'rounded-full [&_svg]:size-8 [&_svg]:rounded-full [&_svg]:p-1.5',
  '[&_svg]:transition-colors interactive:[&_svg]:bg-white/15',
)

interface GalleryControlsProps {
  count: number
  index: number
  onStep: (delta: number) => void
  onToggle: () => void
  playing: boolean
}

export default function GalleryControls({ count, index, onStep, onToggle, playing }: GalleryControlsProps) {
  const toggleLabel = playing ? '暂停轮播' : '播放轮播'

  return (
    <div
      aria-label="图片轮播"
      className="ml-auto flex items-center"
      role="group"
    >
      <Button
        aria-label={toggleLabel}
        className={cn(controlClass, '[&_svg]:p-2')}
        onClick={onToggle}
        size="icon"
        title={toggleLabel}
        type="button"
        variant="bare"
      >
        {playing ? <Pause /> : <Play />}
      </Button>
      <span className="mx-1 h-4 w-px bg-white/40" />
      <Button
        aria-label="上一张图片"
        className={controlClass}
        onClick={() => onStep(-1)}
        size="icon"
        title="上一张图片"
        type="button"
        variant="bare"
      >
        <ChevronLeft size={18} />
      </Button>
      <span
        aria-atomic="true"
        aria-live={playing ? 'off' : 'polite'}
      >
        <span className="sr-only">{`第 ${index + 1} 张，共 ${count} 张`}</span>
        <span
          aria-hidden="true"
          className="flex items-center gap-2 figures text-[13px] font-medium"
        >
          {String(index + 1).padStart(2, '0')}
          <span className="h-3 w-px rotate-18 bg-white/60" />
          <span className="text-white/80">{String(count).padStart(2, '0')}</span>
        </span>
      </span>
      <Button
        aria-label="下一张图片"
        className={controlClass}
        onClick={() => onStep(1)}
        size="icon"
        title="下一张图片"
        type="button"
        variant="bare"
      >
        <ChevronRight size={18} />
      </Button>
    </div>
  )
}
