"use client"

import { useState } from "react"
import { Role } from "@prisma/client"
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
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { toast } from "sonner"

interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: Role;
  department: string;
}

const MOCK_USERS: UserRecord[] = [
  { id: "u1", name: "系统管理员", email: "admin@company.com", role: Role.ADMIN, department: "IT部" },
  { id: "u2", name: "张小凡", email: "zhang@company.com", role: Role.USER, department: "市场部" },
]

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserRecord[]>(MOCK_USERS)

  const handleRoleChange = (userId: string, newRole: Role) => {
    setUsers(users.map(u => u.id === userId ? { ...u, role: newRole } : u))
    toast.success(`用户权限已更新为 ${newRole}`)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">用户与权限</h1>
        <p className="text-sm text-muted-foreground">管理公司员工角色及其对系统的访问权限</p>
      </div>

      <div className="bg-white rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>用户</TableHead>
              <TableHead>部门</TableHead>
              <TableHead>当前角色</TableHead>
              <TableHead className="text-right">角色调整</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-slate-100 text-slate-600">
                        {user.name[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="font-medium">{user.name}</span>
                      <span className="text-xs text-muted-foreground">{user.email}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{user.department}</TableCell>
                <TableCell>
                  <Badge variant={user.role === Role.ADMIN ? "default" : "secondary"}>
                    {user.role === Role.ADMIN ? "管理员" : "普通用户"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Select
                    defaultValue={user.role}
                    onValueChange={(val) => handleRoleChange(user.id, val as Role)}
                  >
                    <SelectTrigger className="w-[120px] ml-auto h-8 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={Role.USER}>普通用户</SelectItem>
                      <SelectItem value={Role.ADMIN}>管理员</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
