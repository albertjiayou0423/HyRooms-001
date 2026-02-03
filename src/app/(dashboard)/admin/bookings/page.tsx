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
import { Download, Search, Check, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import { format } from "date-fns"
import { zhCN } from "date-fns/locale"

interface BookingRecord {
  id: string;
  user: { name: string; email: string };
  room: { name: string };
  startTime: Date;
  endTime: Date;
  status: BookingStatus;
  reason: string;
}

const MOCK_BOOKINGS: BookingRecord[] = [
  {
    id: "bk_1",
    user: { name: "张三", email: "zhangsan@example.com" },
    room: { name: "第一会议室" },
    startTime: new Date(),
    endTime: new Date(Date.now() + 3600000),
    status: BookingStatus.PENDING,
    reason: "客户演示",
  },
]

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<BookingRecord[]>(MOCK_BOOKINGS)

  const handleApprove = (id: string) => {
    setBookings(bookings.map(b => b.id === id ? { ...b, status: BookingStatus.APPROVED } : b))
    toast.success("预约已批准")
  }

  const handleReject = (id: string) => {
    setBookings(bookings.map(b => b.id === id ? { ...b, status: BookingStatus.REJECTED } : b))
    toast.error("预约已拒绝")
  }

  const exportToExcel = () => {
    toast.loading("正在导出报表...")
    setTimeout(() => {
      toast.success("报表导出成功")
    }, 1500)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 self-start">预约记录审核</h1>

        <div className="flex gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="搜索用户或会议室..." className="pl-9" />
          </div>
          <Button variant="outline" onClick={exportToExcel} className="gap-2">
            <Download size={16} />
            导出
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>预约人</TableHead>
              <TableHead>会议室</TableHead>
              <TableHead>时间</TableHead>
              <TableHead>事由</TableHead>
              <TableHead>状态</TableHead>
              <TableHead className="text-right">审核操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bookings.map((booking) => (
              <TableRow key={booking.id}>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium">{booking.user.name}</span>
                    <span className="text-xs text-muted-foreground">{booking.user.email}</span>
                  </div>
                </TableCell>
                <TableCell>{booking.room.name}</TableCell>
                <TableCell>
                  {format(booking.startTime, "MM-dd HH:mm", { locale: zhCN })}
                </TableCell>
                <TableCell>{booking.reason}</TableCell>
                <TableCell>
                  <Badge variant={booking.status === BookingStatus.PENDING ? "secondary" : "outline"}>
                    {booking.status === BookingStatus.PENDING ? "待审核" :
                     booking.status === BookingStatus.APPROVED ? "已通过" : "已驳回"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  {booking.status === BookingStatus.PENDING && (
                    <div className="flex justify-end gap-2">
                      <Button size="sm" variant="outline" className="h-8 w-8 p-0 text-success border-success/20 hover:bg-success/10" onClick={() => handleApprove(booking.id)}>
                        <Check size={16} />
                      </Button>
                      <Button size="sm" variant="outline" className="h-8 w-8 p-0 text-destructive border-destructive/20 hover:bg-destructive/10" onClick={() => handleReject(booking.id)}>
                        <X size={16} />
                      </Button>
                    </div>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
