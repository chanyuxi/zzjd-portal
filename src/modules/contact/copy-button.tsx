import { Check, Copy } from 'lucide-react'
import { useState } from 'react'

import { Button } from '@/components/ui/button'

export default function CopyButton({ label, text, variant = 'link' }: { label: string, text: string, variant?: 'link' | 'outline' }) {
  const [status, setStatus] = useState<'copied' | 'error' | 'idle' | 'pending'>('idle')
  const feedback = { copied: '已复制', error: label, idle: label, pending: '正在复制…' }

  async function copy() {
    setStatus('pending')
    try {
      await navigator.clipboard.writeText(text)
      setStatus('copied')
    }
    catch {
      setStatus('error')
    }
  }
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-error">
      <Button
        disabled={status === 'pending'}
        onClick={copy}
        size={variant === 'link' ? 'link' : 'default'}
        type="button"
        variant={variant}
      >
        {status === 'copied' ? <Check size={16} /> : <Copy size={16} />}
        <span aria-live="polite">{feedback[status]}</span>
      </Button>
      {status === 'error' && <span role="alert">复制失败，请选中文字手动复制</span>}
    </div>
  )
}
