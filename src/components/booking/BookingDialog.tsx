"use client"

import { useState } from "react"
import { Room } from "@prisma/client"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { format, addHours, startOfHour, parse } from "date-fns"
import { zhCN } from "date-fns/locale"
import { toast } from "sonner"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { InfoIcon } from "lucide-react"
import { validateBookingRules } from "@/lib/booking-utils"

const formSchema = z.object({
  reason: z.string().min(2, "请输入预约事由"),
  headcount: z.number().min(1, "人数必须大于0"),
  date: z.date(),
  startTime: z.string(),
  endTime: z.string(),
})

interface BookingDialogProps {
  room: Room | null
  isOpen: boolean
  onClose: () => void
}

const TIME_SLOTS = Array.from({ length: 24 * 2 }, (_, i) => {
  const hour = Math.floor(i / 2)
  const minute = i % 2 === 0 ? "00" : "30"
  return `${hour.toString().padStart(2, "0")}:${minute}`
})

export function BookingDialog({ room, isOpen, onClose }: BookingDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [conflict, setConflict] = useState<string | null>(null)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      reason: "",
      headcount: 0,
      date: new Date(),
      startTime: format(addHours(startOfHour(new Date()), 1), "HH:mm"),
      endTime: format(addHours(startOfHour(new Date()), 2), "HH:mm"),
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true)
    setConflict(null)

    // Combine date and time
    const startDateTime = parse(values.startTime, "HH:mm", values.date)
    const endDateTime = parse(values.endTime, "HH:mm", values.date)

    // Validate Rules (Function 10)
    const validation = validateBookingRules(startDateTime, endDateTime, 0) // Mocking user daily count as 0
    if (!validation.valid) {
      toast.error(validation.message)
      setIsSubmitting(false)
      return
    }

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Mock conflict detection (Function 4)
    if (values.startTime === "10:00") {
      setConflict("该时段已被他人预约。推荐可用时段：11:00 - 12:00")
      setIsSubmitting(false)
      return
    }

    toast.success("预约申请已提交，等待管理员审核")
    setIsSubmitting(false)
    onClose()
  }

  if (!room) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>预约会议室：{room.name}</DialogTitle>
          <DialogDescription>
            请填写会议信息并选择预约时间。管理员审核通过后即可使用。
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>预约日期</FormLabel>
                      <div className="border rounded-md p-1">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          locale={zhCN}
                          className="rounded-md"
                        />
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="reason"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>会议事由</FormLabel>
                      <FormControl>
                        <Input placeholder="例如：部门周会" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="headcount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>参会人数</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          {...field}
                          onChange={(e) => field.onChange(Number(e.target.value))}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-2">
                  <FormField
                    control={form.control}
                    name="startTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>开始时间</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="开始" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="h-48">
                            {TIME_SLOTS.map(slot => (
                              <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="endTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>结束时间</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="结束" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="h-48">
                            {TIME_SLOTS.map(slot => (
                              <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {conflict && (
                  <Alert variant="destructive" className="bg-rose-50 text-rose-900 border-rose-200">
                    <InfoIcon className="h-4 w-4" />
                    <AlertTitle>时间冲突</AlertTitle>
                    <AlertDescription>{conflict}</AlertDescription>
                  </Alert>
                )}
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>
                取消
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "正在提交..." : "提交预约"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
