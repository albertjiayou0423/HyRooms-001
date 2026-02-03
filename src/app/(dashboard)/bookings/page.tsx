"use client"

import { useState } from "react"
import { Room, RoomStatus } from "@prisma/client"
import { RoomCard } from "@/components/booking/RoomCard"
import { BookingDialog } from "@/components/booking/BookingDialog"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter } from "lucide-react"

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
  {
    id: "2",
    name: "第二会议室 (中型)",
    capacity: 10,
    floor: 3,
    equipment: ["投影仪", "白板"],
    status: RoomStatus.NORMAL,
    departmentId: null,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "3",
    name: "灵感空间 (小型)",
    capacity: 4,
    floor: 2,
    equipment: ["白板"],
    status: RoomStatus.MAINTENANCE,
    departmentId: null,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "4",
    name: "行政专属会议室",
    capacity: 15,
    floor: 5,
    equipment: ["视频会议"],
    status: RoomStatus.NORMAL,
    departmentId: "dept_admin",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

export default function BookingsPage() {
  const [search, setSearch] = useState("")
  const [floor, setFloor] = useState("all")
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const filteredRooms = MOCK_ROOMS.filter(room => {
    const matchesSearch = room.name.includes(search)
    const matchesFloor = floor === "all" || room.floor.toString() === floor
    return matchesSearch && matchesFloor
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 self-start">会议室预约</h1>

        <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="搜索会议室名称..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select value={floor} onValueChange={setFloor}>
            <SelectTrigger className="w-full sm:w-[120px]">
              <SelectValue placeholder="楼层" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">所有楼层</SelectItem>
              <SelectItem value="2">2层</SelectItem>
              <SelectItem value="3">3层</SelectItem>
              <SelectItem value="5">5层</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredRooms.map((room) => (
          <RoomCard
            key={room.id}
            room={room}
            onBook={(r) => {
              setSelectedRoom(r)
              setIsDialogOpen(true)
            }}
          />
        ))}
      </div>

      <BookingDialog
        room={selectedRoom}
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
      />

      {filteredRooms.length === 0 && (
        <div className="text-center py-20 bg-white rounded-lg border border-dashed border-slate-300">
          <p className="text-muted-foreground">未找到匹配的会议室</p>
        </div>
      )}
    </div>
  )
}
