import { Download, QrCode } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { assetUrl } from '@/router/assets'

export default function WechatCode() {
  const url = assetUrl('/images/contact-code.png')
  return (
    <Dialog>
      <DialogTrigger
        aria-label="查看企业微信二维码"
        className="text-link"
        id="wechat"
      >
        <QrCode size={16} />
        查看二维码
      </DialogTrigger>
      <DialogContent className="justify-items-center sm:max-w-sm">
        <DialogTitle>微信扫码添加顾问</DialogTitle>
        <DialogDescription className="sr-only">可将二维码保存到相册，在微信中识别。</DialogDescription>
        <img
          alt="企业微信联系二维码"
          height="312"
          src={url}
          width="312"
        />
        <Button
          asChild
          variant="outline"
        >
          <a
            download="召之即到企业微信.png"
            href={url}
          >
            <Download size={18} />
            保存二维码
          </a>
        </Button>
      </DialogContent>
    </Dialog>
  )
}
