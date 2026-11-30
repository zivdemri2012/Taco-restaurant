import { hours } from '../data/site'

const toMinutes = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}
const fmt = (mins) => {
  const m = ((mins % 1440) + 1440) % 1440
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
}
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

/** Current weekday and minutes-since-midnight in Madrid, regardless of the visitor's timezone. */
export function madridNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Madrid', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(date)
  const get = (t) => parts.find((p) => p.type === t).value
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  return { day, minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

/** Returns { open, label } describing whether the restaurant is open right now. */
export function openStatus(date = new Date()) {
  const { day, minutes } = madridNow(date)
  // Ranges from yesterday that run past midnight, shifted to today's clock.
  const yesterday = (day + 6) % 7
  const ranges = [
    ...hours[yesterday].map(([o, c]) => [toMinutes(o) - 1440, toMinutes(c) - 1440]),
    ...hours[day].map(([o, c]) => [toMinutes(o), toMinutes(c)]),
  ]
  const current = ranges.find(([o, c]) => minutes >= o && minutes < c)
  if (current) return { open: true, label: `Open now · until ${fmt(current[1])}` }

  const laterToday = ranges.find(([o]) => o > minutes)
  if (laterToday) return { open: false, label: `Closed · opens today at ${fmt(laterToday[0])}` }

  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7
    if (hours[d].length) {
      const when = i === 1 ? 'tomorrow' : DAY_NAMES[d]
      return { open: false, label: `Closed · opens ${when} at ${hours[d][0][0]}` }
    }
  }
  return { open: false, label: 'Closed' }
}

/** Bookable time slots (every 30 min, last seating 90 min before close) for a given weekday. */
export function timeSlots(day) {
  const slots = []
  for (const [o, c] of hours[day] ?? []) {
    for (let t = toMinutes(o); t <= toMinutes(c) - 90; t += 30) slots.push(fmt(t))
  }
  return slots
}
