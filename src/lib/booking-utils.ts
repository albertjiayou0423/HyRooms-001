import { differenceInHours, isBefore, isAfter, areIntervalsOverlapping } from "date-fns"

export const MAX_BOOKING_HOURS = 4
export const MAX_DAILY_BOOKINGS = 3

export interface BookingInterval {
  start: Date
  end: Date
}

/**
 * Checks if a new booking conflicts with existing ones
 */
export function checkConflict(newBooking: BookingInterval, existingBookings: BookingInterval[]) {
  return existingBookings.some(existing =>
    areIntervalsOverlapping(newBooking, existing)
  )
}

/**
 * Checks if the booking adheres to company regulations
 */
export function validateBookingRules(
  startTime: Date,
  endTime: Date,
  userDailyCount: number
) {
  const duration = differenceInHours(endTime, startTime)

  if (duration > MAX_BOOKING_HOURS) {
    return { valid: false, message: `单次预约时长不能超过 ${MAX_BOOKING_HOURS} 小时` }
  }

  if (userDailyCount >= MAX_DAILY_BOOKINGS) {
    return { valid: false, message: `每日最多预约次数为 ${MAX_DAILY_BOOKINGS} 次` }
  }

  if (isBefore(startTime, new Date())) {
    return { valid: false, message: "不能预约过去的时间" }
  }

  if (!isAfter(endTime, startTime)) {
    return { valid: false, message: "结束时间必须晚于开始时间" }
  }

  return { valid: true }
}
