import { Children, cloneElement, isValidElement, useMemo, useState } from 'react'
import { CalendarCheck, Info, LoaderCircle, RotateCcw } from 'lucide-react'
import { contact } from '../data/site'
import { madridNow, timeSlots } from '../lib/hours'
import { Photo, Reveal, SectionHeading } from './ui'

const MAX_DAYS_AHEAD = 90
const empty = { name: '', phone: '', date: '', time: '', guests: '2', requests: '' }

const pad = (n) => String(n).padStart(2, '0')
const isoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
const parseDate = (s) => {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}

function validate(values, today, maxDate) {
  const errors = {}
  const name = values.name.trim()
  if (!name) errors.name = 'Please enter your full name.'
  else if (name.length < 2 || !/^[\p{L}][\p{L}\s.'-]*$/u.test(name)) errors.name = 'Please enter a valid name (letters only).'

  const digits = values.phone.replace(/[\s()-]/g, '')
  if (!digits) errors.phone = 'Please enter a phone number so we can reach you.'
  else if (!/^\+?\d{7,15}$/.test(digits)) errors.phone = 'Please enter a valid phone number, e.g. +34 600 123 456.'

  if (!values.date) errors.date = 'Please choose a date.'
  else if (values.date < today) errors.date = 'That date has already passed.'
  else if (values.date > maxDate) errors.date = `We take bookings up to ${MAX_DAYS_AHEAD} days ahead.`
  else if (parseDate(values.date).getDay() === 1) errors.date = 'We are closed on Mondays. Please choose another day.'

  if (!errors.date && !values.time) errors.time = 'Please choose a time.'
  if (values.requests.length > 300) errors.requests = 'Please keep special requests under 300 characters.'
  return errors
}

export default function Reservations() {
  const [values, setValues] = useState(empty)
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | done
  const [booking, setBooking] = useState(null)

  const today = isoDate(new Date())
  const maxDate = isoDate(new Date(Date.now() + MAX_DAYS_AHEAD * 86400000))
  const errors = validate(values, today, maxDate)

  const slots = useMemo(() => {
    if (!values.date) return []
    const all = timeSlots(parseDate(values.date).getDay())
    if (values.date !== today) return all
    // For today, hide slots less than an hour away (Madrid time).
    const { minutes } = madridNow()
    return all.filter((t) => {
      const [h, m] = t.split(':').map(Number)
      return h * 60 + m >= minutes + 60
    })
  }, [values.date, today])

  const update = (field) => (e) => {
    const value = e.target.value
    setValues((v) => ({ ...v, [field]: value, ...(field === 'date' ? { time: '' } : {}) }))
  }
  const blur = (field) => () => setTouched((t) => ({ ...t, [field]: true }))
  const show = (field) => touched[field] && errors[field]

  const onSubmit = (e) => {
    e.preventDefault()
    setTouched({ name: true, phone: true, date: true, time: true, requests: true })
    if (Object.keys(errors).length) {
      const first = ['name', 'phone', 'date', 'time', 'requests'].find((f) => errors[f])
      document.getElementById(`res-${first}`)?.focus()
      return
    }
    setStatus('sending')
    // No backend is connected: simulate a short network delay, then show a demo confirmation.
    setTimeout(() => {
      setBooking({ ...values, name: values.name.trim(), ref: `DEMO-${Math.random().toString(36).slice(2, 7).toUpperCase()}` })
      setStatus('done')
    }, 900)
  }

  const reset = () => {
    setValues(empty)
    setTouched({})
    setBooking(null)
    setStatus('idle')
  }

  const longDate = (s) =>
    parseDate(s).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <section id="reserve" className="section reserve">
      <Photo slug="gallery-tapas" alt="" className="reserve__bg" sizes="100vw" />
      <div className="reserve__shade" aria-hidden="true" />
      <div className="container reserve__inner">
        <div className="reserve__intro">
          <SectionHeading
            eyebrow="Reservas"
            title="Reserve a Table"
            intro="Book lunch or dinner below. For groups of more than ten, or to arrange a private celebration, please call us."
            align="left"
            light
          />
          <Reveal className="demo-note" delay={120}>
            <Info size={18} aria-hidden="true" />
            <p>
              <strong>Demo booking system.</strong> This form is a preview. Submitting it does not send or store anything,
              and no real table is reserved.
            </p>
          </Reveal>
        </div>

        <Reveal className="reserve__card" delay={100}>
          {status === 'done' && booking ? (
            <div className="confirm" role="status" aria-live="polite">
              <span className="confirm__icon"><CalendarCheck size={30} /></span>
              <p className="eyebrow">¡Gracias, {booking.name.split(' ')[0]}!</p>
              <h3>Your request is noted</h3>
              <p className="confirm__demo">
                This is a <strong>demo confirmation</strong>. No reservation has been made.
              </p>
              <dl className="confirm__details">
                <div><dt>Name</dt><dd>{booking.name}</dd></div>
                <div><dt>Date</dt><dd>{longDate(booking.date)}</dd></div>
                <div><dt>Time</dt><dd>{booking.time}</dd></div>
                <div><dt>Guests</dt><dd>{booking.guests}</dd></div>
                <div><dt>Phone</dt><dd>{booking.phone}</dd></div>
                {booking.requests.trim() && <div className="full"><dt>Requests</dt><dd>{booking.requests.trim()}</dd></div>}
                <div className="full"><dt>Reference</dt><dd className="mono">{booking.ref}</dd></div>
              </dl>
              <button type="button" className="btn btn--outline" onClick={reset}>
                <RotateCcw size={16} aria-hidden="true" /> Make another booking
              </button>
            </div>
          ) : (
            <form className="form" onSubmit={onSubmit} noValidate>
              <Field id="name" label="Full name" error={show('name')} className="full">
                <input id="res-name" type="text" autoComplete="name" value={values.name} onChange={update('name')} onBlur={blur('name')} placeholder="Your name" />
              </Field>
              <Field id="phone" label="Phone number" error={show('phone')} className="full">
                <input id="res-phone" type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={update('phone')} onBlur={blur('phone')} placeholder="+34 600 123 456" />
              </Field>
              <Field id="date" label="Date" error={show('date')}>
                <input id="res-date" type="date" min={today} max={maxDate} value={values.date} onChange={update('date')} onBlur={blur('date')} />
              </Field>
              <Field id="time" label="Time" error={show('time')}>
                <select id="res-time" value={values.time} onChange={update('time')} onBlur={blur('time')} disabled={!values.date || !!errors.date}>
                  <option value="">{!values.date ? 'Choose a date first' : slots.length ? 'Select a time' : 'No times left'}</option>
                  {slots.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </Field>
              <Field id="guests" label="Guests" className="full">
                <select id="res-guests" value={values.guests} onChange={update('guests')}>
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>
                  ))}
                </select>
              </Field>
              <Field id="requests" label="Special requests" optional error={show('requests')} className="full">
                <textarea id="res-requests" rows={3} maxLength={320} value={values.requests} onChange={update('requests')} onBlur={blur('requests')} placeholder="Allergies, a high chair, a birthday…" />
                <span className="form__count" aria-hidden="true">{values.requests.length}/300</span>
              </Field>
              <button type="submit" className="btn btn--primary btn--block full" disabled={status === 'sending'}>
                {status === 'sending' ? <><LoaderCircle size={18} className="spin" aria-hidden="true" /> Checking availability…</> : 'Request Reservation'}
              </button>
              <p className="form__alt full">
                Prefer to talk? Call us at <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
              </p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}

function Field({ id, label, optional, error, className = '', children }) {
  return (
    <div className={`field ${error ? 'has-error' : ''} ${className}`}>
      <label htmlFor={`res-${id}`}>
        {label} {optional && <span className="field__optional">(optional)</span>}
      </label>
      <div className="field__control">
        {Children.map(children, (child, i) =>
          i === 0 && isValidElement(child)
            ? cloneElement(child, { 'aria-invalid': error ? true : undefined, 'aria-describedby': error ? `res-${id}-error` : undefined })
            : child,
        )}
      </div>
      {error && <p className="field__error" id={`res-${id}-error`} role="alert">{error}</p>}
    </div>
  )
}
