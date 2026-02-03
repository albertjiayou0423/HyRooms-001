"use client"

import { useState } from "react"
import { useSession } from "next-auth/react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "sonner"
import { Star, History, User as UserIcon } from "lucide-react"

export default function ProfilePage() {
  const { data: session } = useSession()
  const [isEditing, setIsEditing] = useState(false)

  const handleSave = () => {
    toast.success("个人信息已更新")
    setIsEditing(false)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-6 p-4">
        <Avatar className="h-20 w-20">
          <AvatarImage src="" />
          <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
            {session?.user?.name?.[0] || "U"}
          </AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-2xl font-bold">{session?.user?.name || "用户姓名"}</h1>
          <p className="text-muted-foreground">{session?.user?.email}</p>
        </div>
      </div>

      <Tabs defaultValue="info" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="info" className="gap-2">
            <UserIcon size={16} /> 个人信息
          </TabsTrigger>
          <TabsTrigger value="favorites" className="gap-2">
            <Star size={16} /> 常用收藏
          </TabsTrigger>
          <TabsTrigger value="history" className="gap-2">
            <History size={16} /> 历史记录
          </TabsTrigger>
        </TabsList>

        <TabsContent value="info" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>基本资料</CardTitle>
              <CardDescription>管理您的个人联系方式和偏好设置</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>姓名</Label>
                  <Input defaultValue={session?.user?.name || ""} disabled={!isEditing} />
                </div>
                <div className="space-y-2">
                  <Label>邮箱</Label>
                  <Input defaultValue={session?.user?.email || ""} disabled={true} />
                </div>
                <div className="space-y-2">
                  <Label>手机号</Label>
                  <Input placeholder="未绑定" disabled={!isEditing} />
                </div>
                <div className="space-y-2">
                  <Label>所属部门</Label>
                  <Input defaultValue="研发部" disabled={true} />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                {!isEditing ? (
                  <Button variant="outline" onClick={() => setIsEditing(true)}>编辑资料</Button>
                ) : (
                  <>
                    <Button variant="ghost" onClick={() => setIsEditing(false)}>取消</Button>
                    <Button onClick={handleSave}>保存更改</Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="favorites" className="mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium">第一会议室 (大型)</p>
                  <p className="text-xs text-muted-foreground">3层 | 20人</p>
                </div>
                <Button variant="ghost" size="icon" className="text-amber-400">
                  <Star fill="currentColor" size={18} />
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="history" className="mt-6">
          <Card>
            <CardContent className="p-0">
              <div className="divide-y">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="p-4 flex justify-between items-center">
                    <div>
                      <p className="font-medium">产品评审会议</p>
                      <p className="text-xs text-muted-foreground">2024-02-0{i} 10:00 - 11:30</p>
                    </div>
                    <span className="text-xs text-muted-foreground">已完成</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
