"use client"

import { useState } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Plus, Edit, Trash2, Building2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

const MOCK_DEPARTMENTS = [
  { id: "1", name: "行政部", userCount: 5, roomCount: 1, isExclusive: true },
  { id: "2", name: "研发部", userCount: 45, roomCount: 2, isExclusive: false },
  { id: "3", name: "市场部", userCount: 20, roomCount: 0, isExclusive: false },
]

export default function DepartmentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">部门管理</h1>
          <p className="text-sm text-muted-foreground">管理公司组织架构及部门专属权限</p>
        </div>
        <Button className="gap-2">
          <Plus size={16} />
          新增部门
        </Button>
      </div>

      <div className="bg-white rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>部门名称</TableHead>
              <TableHead>成员数量</TableHead>
              <TableHead>专属会议室</TableHead>
              <TableHead>状态</TableHead>
              <TableHead className="text-right">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MOCK_DEPARTMENTS.map((dept) => (
              <TableRow key={dept.id}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-2">
                    <Building2 size={16} className="text-muted-foreground" />
                    {dept.name}
                  </div>
                </TableCell>
                <TableCell>{dept.userCount} 人</TableCell>
                <TableCell>{dept.roomCount} 间</TableCell>
                <TableCell>
                  {dept.isExclusive ? (
                    <Badge variant="secondary" className="bg-indigo-50 text-indigo-700">含专属会议室</Badge>
                  ) : (
                    <Badge variant="outline">常规部门</Badge>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon"><Edit size={16} /></Button>
                    <Button variant="ghost" size="icon" className="text-destructive"><Trash2 size={16} /></Button>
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
