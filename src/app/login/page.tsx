"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "lucide-react"
import { toast } from "sonner"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // For demo purposes, we allow any login or just mock it
    // In real app: const result = await signIn("credentials", { email, password, redirect: false })

    toast.success("登录成功")
    router.push("/bookings")
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <Card className="w-full max-w-md shadow-lg border-slate-200">
        <CardHeader className="space-y-1 flex flex-col items-center">
          <div className="bg-primary text-white p-3 rounded-xl mb-4">
            <Calendar size={32} />
          </div>
          <CardTitle className="text-2xl font-bold">会议管家</CardTitle>
          <CardDescription>
            请输入您的账号以访问会议室管理系统
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">邮箱 / 手机号</Label>
              <Input
                id="email"
                type="text"
                placeholder="name@company.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">密码</Label>
                <Button variant="link" className="p-0 h-auto text-xs font-normal">
                  忘记密码？
                </Button>
              </div>
              <Input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button className="w-full" type="submit" disabled={loading}>
              {loading ? "正在登录..." : "登录"}
            </Button>
            <div className="text-center text-sm text-muted-foreground">
              还没有账号？ <Button variant="link" className="p-0 h-auto font-normal">立即申请</Button>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}
