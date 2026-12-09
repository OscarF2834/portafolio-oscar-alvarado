import { useId } from 'react'

export function BrandLogo() {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const gradient = `oa-gradient-${id}`
  const glow = `oa-glow-${id}`
  const glass = `oa-glass-${id}`

  return (
    <svg className="brand-logo-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gradient} x1="8" y1="41" x2="41" y2="6" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8b5cf6" />
          <stop offset=".48" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#f0abfc" />
        </linearGradient>
        <radialGradient
          id={glow}
          cx="0"
          cy="0"
          r="1"
          gradientTransform="translate(24 19) rotate(90) scale(24)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#38bdf8" stopOpacity=".32" />
          <stop offset=".55" stopColor="#8b5cf6" stopOpacity=".12" />
          <stop offset="1" stopColor="#0a0a10" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={glass} x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" stopOpacity=".14" />
          <stop offset=".55" stopColor="#ffffff" stopOpacity=".02" />
          <stop offset="1" stopColor="#ffffff" stopOpacity=".08" />
        </linearGradient>
      </defs>

      <rect x="2.75" y="2.75" width="42.5" height="42.5" rx="14" fill="#08080d" />
      <rect x="3.75" y="3.75" width="40.5" height="40.5" rx="13" fill={`url(#${glow})`} />
      <rect
        x="3.75"
        y="3.75"
        width="40.5"
        height="40.5"
        rx="13"
        fill="none"
        stroke={`url(#${gradient})`}
        strokeWidth="1.5"
      />
      <rect
        x="6.75"
        y="6.75"
        width="34.5"
        height="34.5"
        rx="10.5"
        fill={`url(#${glass})`}
        stroke="rgba(255, 255, 255, 0.08)"
        strokeWidth=".8"
      />

      <circle
        cx="24"
        cy="23.5"
        r="13.2"
        fill="none"
        stroke={`url(#${gradient})`}
        strokeOpacity=".32"
        strokeWidth="1"
        strokeDasharray="1.5 4.2"
      />
      <path
        d="M24 10.5 34.2 33.5h-4.8l-1.8-4.2h-7.2l-1.8 4.2h-4.8L24 10.5Z"
        fill={`url(#${gradient})`}
      />
      <path d="m22 25.1 2-4.7 2 4.7h-4Z" fill="#08080d" />
      <path
        d="M8 37.2c5-3.1 10-3.1 15 0s10 3.1 15 0"
        fill="none"
        stroke={`url(#${gradient})`}
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity=".55"
      />

      <circle cx="37.2" cy="10.8" r="2.1" fill="#67e8f9" />
      <circle cx="37.2" cy="10.8" r="4.2" fill="none" stroke="#67e8f9" strokeOpacity=".25" />
      <circle cx="10.6" cy="13.8" r="1.2" fill="#f0abfc" opacity=".85" />
    </svg>
  )
}
