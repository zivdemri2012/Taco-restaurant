import { useEffect, useState } from 'react'
import { Clock } from 'lucide-react'
import { openStatus } from '../lib/hours'

export default function OpenStatus({ className = '' }) {
  const [status, setStatus] = useState(() => openStatus())
  useEffect(() => {
    const id = setInterval(() => setStatus(openStatus()), 60_000)
    return () => clearInterval(id)
  }, [])
  return (
    <a href="#contact" className={`open-status ${status.open ? 'is-open' : 'is-closed'} ${className}`}>
      <span className="open-status__dot" aria-hidden="true" />
      <Clock size={15} aria-hidden="true" />
      <span>{status.label}</span>
      <span className="visually-hidden"> (Barcelona time). See all opening hours.</span>
    </a>
  )
}
