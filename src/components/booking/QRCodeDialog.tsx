"use client"

import { QRCodeSVG } from "qrcode.react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

interface QRCodeDialogProps {
  isOpen: boolean
  onClose: () => void
  bookingId: string
  roomName: string
}

export function QRCodeDialog({ isOpen, onClose, bookingId, roomName }: QRCodeDialogProps) {
  // In a real app, this URL would point to the sign-in page
  const signInUrl = `${typeof window !== "undefined" ? window.location.origin : ""}/sign-in/${bookingId}`

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md flex flex-col items-center py-10">
        <DialogHeader>
          <DialogTitle className="text-center">{roomName} - 会议签到码</DialogTitle>
        </DialogHeader>
        <div className="bg-white p-4 rounded-xl border-2 border-primary/20 mt-4">
          <QRCodeSVG value={signInUrl} size={200} />
        </div>
        <p className="mt-6 text-sm text-muted-foreground text-center">
          请参会人员扫描上方二维码完成签到
        </p>
        <Button onClick={onClose} className="mt-4 w-full">
          关闭
        </Button>
      </DialogContent>
    </Dialog>
  )
}
