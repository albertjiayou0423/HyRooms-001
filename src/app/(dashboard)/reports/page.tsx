"use client"

import { useState } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { toast } from "sonner"
import { AlertCircle, CheckCircle2 } from "lucide-react"

const formSchema = z.object({
  roomId: z.string().min(1, "请选择会议室"),
  description: z.string().min(5, "请详细描述故障情况（至少5个字）"),
})

export default function ReportsPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      roomId: "",
      description: "",
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    toast.success("故障上报成功，我们将尽快处理")
    form.reset()
    setIsSubmitting(false)
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">故障上报</h1>
        <p className="text-sm text-muted-foreground">发现会议室设备问题？请及时告知我们</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">提交报告</CardTitle>
          <CardDescription>管理员将在核实后进行维修</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="roomId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>会议室</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="选择出现问题的会议室" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="1">第一会议室 (大型)</SelectItem>
                        <SelectItem value="2">第二会议室 (中型)</SelectItem>
                        <SelectItem value="3">灵感空间 (小型)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>故障描述</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="请描述具体问题（如：投影仪无法开启、白板笔没墨了等）"
                        className="min-h-[120px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "正在提交..." : "提交故障报告"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}
