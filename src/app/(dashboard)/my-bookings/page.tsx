"use client"

import { useState } from "react"
import { BookingStatus } from "@prisma/client"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, QrCode, XCircle } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { QRCodeDialog } from "@/components/booking/QRCodeDialog"
import { format } from "date-fns"
import { zhCN } from "date-fns/locale"

const MOCK_BOOKINGS = [
  {
    id: "bk_1",
    room: { name: "第一会议室" },
    startTime: new Date(Date.now() + 3600000),
    endTime: new Date(Date.now() + 7200000),
    status: BookingStatus.APPROVED,
    reason: "产品需求评审",
  },
  {
    id: "bk_2",
    room: { name: "第二会议室" },
    startTime: new Date(Date.now() + 86400000),
    endTime: new Date(Date.now() + 90000000),
    status: BookingStatus.PENDING,
    reason: "部门周会",
  },
]

export default function MyBookingsPage() {
  const [selectedBooking, setSelectedBooking] = useState<any>(null)
  const [isQRCOpen, setIsQRCOpen] = useState(false)

  const getStatusBadge = (status: BookingStatus) => {
    switch (status) {
      case BookingStatus.APPROVED:
        return <Badge className="bg-success">已通过</Badge>
      case BookingStatus.PENDING:
        return <Badge variant="secondary">待审核</Badge>
      case BookingStatus.REJECTED:
        return <Badge variant="destructive">已驳回</Badge>
      case BookingStatus.CANCELLED:
        return <Badge variant="outline">已取消</Badge>
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">我的预约</h1>
      </div>

      <div className="bg-white rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>会议室</TableHead>
              <TableHead>时间</TableHead>
              <TableHead>事由</TableHead>
              <TableHead>状态</TableHead>
              <TableHead className="text-right">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MOCK_BOOKINGS.map((booking) => (
              <TableRow key={booking.id}>
                <TableCell className="font-medium">{booking.room.name}</TableCell>
                <TableCell>
                  {format(booking.startTime, "MM-dd HH:mm", { locale: zhCN })} -{" "}
                  {format(booking.endTime, "HH:mm", { locale: zhCN })}
                </TableCell>
                <TableCell>{booking.reason}</TableCell>
                <TableCell>{getStatusBadge(booking.status)}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {booking.status === BookingStatus.APPROVED && (
                        <DropdownMenuItem onClick={() => {
                          setSelectedBooking(booking)
                          setIsQRCOpen(true)
                        }}>
                          <QrCode className="mr-2 h-4 w-4" />
                          签到码
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem className="text-destructive">
                        <XCircle className="mr-2 h-4 w-4" />
                        取消预约
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <QRCodeDialog
        isOpen={isQRCOpen}
        onClose={() => setIsQRCOpen(false)}
        bookingId={selectedBooking?.id || ""}
        roomName={selectedBooking?.room.name || ""}
      />
    </div>
  )
}
