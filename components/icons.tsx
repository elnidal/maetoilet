export function BellIcon({ muted }: { muted: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      {muted && <line x1="3" y1="3" x2="21" y2="21" />}
    </svg>
  )
}

export function ChartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
      <path d="M5 20v-7M12 20V4M19 20v-10" />
    </svg>
  )
}

/** Uygulama ikonundaki maskot; dolu iken yüzü sıkışık. */
export function Mascot({ busy, className }: { busy: boolean; className?: string }) {
  return (
    <svg viewBox="140 84 232 342" className={className} aria-hidden="true">
      <g fill="#ffffff">
        <rect x="196" y="100" width="120" height="90" rx="18" />
        <rect x="156" y="190" width="200" height="32" rx="16" />
        <ellipse cx="256" cy="300" rx="100" ry="100" />
        <rect x="226" y="380" width="60" height="30" rx="10" />
      </g>
      <g fill="#f9a8c9">
        <circle cx="200" cy="308" r="13" />
        <circle cx="312" cy="308" r="13" />
      </g>
      {busy ? (
        <g stroke="#312e81" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M216 270l20 12-20 12M296 270l-20 12 20 12M232 330q12-12 24 0t24 0" />
        </g>
      ) : (
        <>
          <g fill="#312e81">
            <circle cx="228" cy="282" r="12" />
            <circle cx="284" cy="282" r="12" />
          </g>
          <path d="M226 316q30 26 60 0" stroke="#312e81" strokeWidth="11" strokeLinecap="round" fill="none" />
        </>
      )}
    </svg>
  )
}
