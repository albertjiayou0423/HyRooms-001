"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import ReactECharts from "echarts-for-react"
import { Users, Calendar, AlertCircle, TrendingUp } from "lucide-react"

export default function AdminDashboardPage() {
  const usageOption = {
    tooltip: { trigger: "axis" },
    grid: { left: "3%", right: "4%", bottom: "3%", containLabel: true },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
    },
    yAxis: { type: "value" },
    series: [
      {
        name: "预约次数",
        type: "line",
        smooth: true,
        data: [12, 19, 15, 22, 18, 5, 3],
        color: "#4f46e5",
        areaStyle: {
          color: {
            type: "linear",
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: "rgba(79, 70, 229, 0.3)" },
              { offset: 1, color: "rgba(79, 70, 229, 0)" },
            ],
          },
        },
      },
    ],
  }

  const roomOption = {
    tooltip: { trigger: "item" },
    legend: { bottom: "0", left: "center" },
    series: [
      {
        name: "会议室热度",
        type: "pie",
        radius: ["40%", "70%"],
        avoidLabelOverlap: false,
        itemStyle: { borderRadius: 10, borderColor: "#fff", borderWidth: 2 },
        label: { show: false },
        data: [
          { value: 40, name: "第一会议室", itemStyle: { color: "#4f46e5" } },
          { value: 30, name: "第二会议室", itemStyle: { color: "#6366f1" } },
          { value: 20, name: "灵感空间", itemStyle: { color: "#818cf8" } },
          { value: 10, name: "行政专属", itemStyle: { color: "#a5b4fc" } },
        ],
      },
    ],
  }

  const stats = [
    { title: "今日预约", value: "12", icon: Calendar, trend: "+20%", color: "text-indigo-600" },
    { title: "使用人数", value: "86", icon: Users, trend: "+12%", color: "text-emerald-600" },
    { title: "故障待处理", value: "2", icon: AlertCircle, trend: "-50%", color: "text-rose-600" },
    { title: "平均利用率", value: "78%", icon: TrendingUp, trend: "+5%", color: "text-amber-600" },
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                <p className={`text-xs mt-1 ${stat.trend.startsWith("+") ? "text-emerald-500" : "text-rose-500"}`}>
                  {stat.trend} 较昨日
                </p>
              </div>
              <div className={`p-3 rounded-full bg-slate-50 ${stat.color}`}>
                <stat.icon size={24} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">近七日预约趋势</CardTitle>
          </CardHeader>
          <CardContent>
            <ReactECharts option={usageOption} style={{ height: "300px" }} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">会议室使用分布</CardTitle>
          </CardHeader>
          <CardContent>
            <ReactECharts option={roomOption} style={{ height: "300px" }} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
