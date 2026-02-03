"use client"

import { useState } from "react"
import { Room, RoomStatus } from "@prisma/client"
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
import { Plus, Edit, Trash2, ShieldCheck } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Switch } from "@/components/ui/switch"
import { toast } from "sonner"

const MOCK_ROOMS: Room[] = [
  {
    id: "1",
    name: "第一会议室 (大型)",
    capacity: 20,
    floor: 3,
    equipment: ["投影仪", "视频会议", "白板"],
    status: RoomStatus.NORMAL,
    departmentId: null,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

export default function AdminRoomsPage() {
  const [rooms, setRooms] = useState<Room[]>(MOCK_ROOMS)

  const toggleStatus = (id: string, currentStatus: RoomStatus) => {
    const nextStatus = currentStatus === RoomStatus.NORMAL ? RoomStatus.MAINTENANCE : RoomStatus.NORMAL
    setRooms(rooms.map(r => r.id === id ? { ...r, status: nextStatus } : r))
    toast.success(`会议室状态已更新为 ${nextStatus === RoomStatus.NORMAL ? "正常" : "维护"}`)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">会议室管理</h1>
          <p className="text-sm text-muted-foreground">配置和管理全公司的会议室资源</p>
        </div>
        <Button className="gap-2">
          <Plus size={16} />
          新增会议室
        </Button>
      </div>

      <div className="bg-white rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>名称</TableHead>
              <TableHead>容量</TableHead>
              <TableHead>楼层</TableHead>
              <TableHead>设备</TableHead>
              <TableHead>状态</TableHead>
              <TableHead className="text-right">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rooms.map((room) => (
              <TableRow key={room.id}>
                <TableCell className="font-medium">{room.name}</TableCell>
                <TableCell>{room.capacity}人</TableCell>
                <TableCell>{room.floor}层</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {room.equipment.map(e => (
                      <Badge key={e} variant="outline" className="text-[10px]">{e}</Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={room.status === RoomStatus.NORMAL}
                      onCheckedChange={() => toggleStatus(room.id, room.status)}
                    />
                    <span className="text-sm">
                      {room.status === RoomStatus.NORMAL ? "正常" : "维护"}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon">
                      <Edit size={16} />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-destructive">
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
