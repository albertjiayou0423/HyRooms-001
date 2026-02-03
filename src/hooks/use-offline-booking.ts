"use client"

import { useState, useEffect } from "react"
import { toast } from "sonner"

interface QueuedBooking {
  id: string
  data: any
  timestamp: number
}

export function useOfflineBooking() {
  const [queue, setQueue] = useState<QueuedBooking[]>([])

  useEffect(() => {
    const saved = localStorage.getItem("booking_queue")
    if (saved) {
      setQueue(JSON.parse(saved))
    }

    const handleOnline = () => {
      syncQueue()
    }

    window.addEventListener("online", handleOnline)
    return () => window.removeEventListener("online", handleOnline)
  }, [])

  const addToQueue = (data: any) => {
    const newBooking = {
      id: Math.random().toString(36).substr(2, 9),
      data,
      timestamp: Date.now(),
    }
    const newQueue = [...queue, newBooking]
    setQueue(newQueue)
    localStorage.setItem("booking_queue", JSON.stringify(newQueue))
    toast.info("当前处于离线状态，预约已存入缓存，联网后将自动提交")
  }

  const syncQueue = async () => {
    const saved = localStorage.getItem("booking_queue")
    if (!saved) return

    const items: QueuedBooking[] = JSON.parse(saved)
    if (items.length === 0) return

    toast.loading(`正在同步 ${items.length} 条离线预约...`)

    // Simulate syncing
    for (const item of items) {
      console.log("Syncing booking:", item.data)
      await new Promise(resolve => setTimeout(resolve, 1000))
    }

    localStorage.removeItem("booking_queue")
    setQueue([])
    toast.success("离线预约同步成功")
  }

  return { addToQueue, queueLength: queue.length }
}
