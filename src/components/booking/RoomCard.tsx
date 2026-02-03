import { Room, RoomStatus } from "@prisma/client"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, MapPin, Monitor, CheckCircle2, AlertTriangle, XCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface RoomCardProps {
  room: Room
  onBook: (room: Room) => void
}

const statusConfig = {
  [RoomStatus.NORMAL]: { label: "可预约", color: "bg-success", icon: CheckCircle2 },
  [RoomStatus.MAINTENANCE]: { label: "维护中", color: "bg-amber-500", icon: AlertTriangle },
  [RoomStatus.DISABLED]: { label: "已停用", color: "bg-destructive", icon: XCircle },
}

export function RoomCard({ room, onBook }: RoomCardProps) {
  const status = statusConfig[room.status]

  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow group border-slate-200">
      <CardHeader className="bg-slate-50/50 p-4">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg font-bold group-hover:text-primary transition-colors">
            {room.name}
          </CardTitle>
          <Badge className={cn("text-[10px] px-1.5 py-0 h-5", status.color)}>
            {status.label}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-4 space-y-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin size={16} />
          <span>{room.floor}层</span>
          <span className="mx-1">|</span>
          <Users size={16} />
          <span>{room.capacity}人</span>
        </div>

        <div className="flex flex-wrap gap-1">
          {room.equipment.map((item) => (
            <Badge key={item} variant="secondary" className="text-[10px] font-normal bg-slate-100 text-slate-600">
              {item}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full active:scale-[0.98] transition-transform"
          disabled={room.status !== RoomStatus.NORMAL}
          onClick={() => onBook(room)}
        >
          立即预约
        </Button>
      </CardFooter>
    </Card>
  )
}
