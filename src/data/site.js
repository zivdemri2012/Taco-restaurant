// Placeholder contact details: replace with the restaurant's real information before launch.
export const contact = {
  addressLines: ['Street address to be confirmed', 'Barcelona, Spain'],
  phoneDisplay: '+34 900 000 000',
  phoneHref: 'tel:+34900000000',
  email: 'reservas@example.com',
}

// Opening hours (Europe/Madrid time). Day 0 = Sunday. Each range is [open, close] in "HH:MM".
// A close time past midnight is written as e.g. "24:30".
export const hours = {
  0: [['13:00', '17:00']],
  1: [],
  2: [['13:00', '16:00'], ['19:30', '23:30']],
  3: [['13:00', '16:00'], ['19:30', '23:30']],
  4: [['13:00', '16:00'], ['19:30', '23:30']],
  5: [['13:00', '16:30'], ['19:30', '24:30']],
  6: [['13:00', '16:30'], ['19:30', '24:30']],
}

export const hoursSummary = [
  { days: 'Tuesday – Thursday', time: '13:00 – 16:00 · 19:30 – 23:30' },
  { days: 'Friday – Saturday', time: '13:00 – 16:30 · 19:30 – 00:30' },
  { days: 'Sunday', time: '13:00 – 17:00' },
  { days: 'Monday', time: 'Closed' },
]

export const socials = [
  { name: 'Instagram', href: 'https://www.instagram.com/' },
  { name: 'Facebook', href: 'https://www.facebook.com/' },
  { name: 'TikTok', href: 'https://www.tiktok.com/' },
]

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'about', label: 'About Us' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
]
