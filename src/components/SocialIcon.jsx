// Simple outline brand marks (lucide no longer ships brand icons).
const paths = {
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  Facebook: <path d="M14 8.5h2.5V5H14c-2.2 0-3.8 1.8-3.8 4v2H8v3.4h2.2V21h3.4v-6.6h2.6l.5-3.4h-3.1V9.3c0-.5.3-.8.8-.8z" />,
  TikTok: <path d="M14.5 3v11.2a3.3 3.3 0 1 1-3.3-3.3M14.5 3c.4 2.6 2.1 4.3 4.7 4.6" />,
}

export default function SocialIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}
