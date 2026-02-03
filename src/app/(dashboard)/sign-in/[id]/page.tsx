"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Loader2 } from "lucide-react"
import { toast } from "sonner"

export default function SignInPage() {
  const { id } = useParams()
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading")
  const router = useRouter()

  useEffect(() => {
    const timer = setTimeout(() => {
      setStatus("success")
      toast.success("签到成功！")
    }, 2000)
    return () => clearTimeout(timer)
  }, [id])

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CardTitle>会议签到</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 py-8">
          {status === "loading" ? (
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <p className="text-muted-foreground">正在验证签到信息...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <CheckCircle2 className="h-16 w-16 text-success" />
              <h2 className="text-xl font-bold">签到成功</h2>
              <p className="text-muted-foreground">预约编号：{id}</p>
              <Button onClick={() => router.push("/bookings")} className="mt-4">
                返回首页
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
