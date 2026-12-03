// The parchment's drawn ornaments. All decorative: hidden from assistive technology.

const CORNERS = ['tl', 'tr', 'bl', 'br'] as const

export function Corners() {
  return (
    <>
      {CORNERS.map((corner) => (
        <svg
          key={corner}
          className={`corner ${corner}`}
          aria-hidden="true"
          viewBox="0 0 34 34"
          fill="none"
          stroke="var(--line)"
          strokeWidth="1.2"
        >
          <path d="M2 32 V12 Q2 2 12 2 H32" />
          <path d="M8 32 V16 Q8 8 16 8 H32" />
          <circle cx="12" cy="12" r="2.5" />
        </svg>
      ))}
    </>
  )
}

export function Divider() {
  return (
    <svg
      className="orn"
      aria-hidden="true"
      viewBox="0 0 260 14"
      fill="none"
      stroke="var(--line)"
      strokeWidth="1"
    >
      <path d="M0 7 H105" />
      <path d="M155 7 H260" />
      <path d="M130 1 L137 7 L130 13 L123 7 Z" fill="var(--line)" />
      <circle cx="113" cy="7" r="2" fill="var(--line)" />
      <circle cx="147" cy="7" r="2" fill="var(--line)" />
    </svg>
  )
}

export function Quill() {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--soft)"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 3 C12 4 7 9 5 17 L4 21 L8 19 C15 17 19 12 20 3 Z" />
      <path d="M4 21 L13 10" />
    </svg>
  )
}

export function WaxSeal() {
  return (
    <svg className="wax" aria-hidden="true" viewBox="0 0 92 92">
      <path
        d="M46 4 C56 6 60 2 68 8 C76 14 82 14 86 24 C90 34 88 38 88 46 C88 56 92 60 86 68 C80 76 78 82 68 86 C58 90 54 88 46 88 C36 88 32 92 24 86 C16 80 10 78 6 68 C2 58 4 54 4 46 C4 36 0 32 6 24 C12 16 14 10 24 6 C34 2 38 4 46 4 Z"
        fill="var(--seal)"
      />
      <circle
        cx="46"
        cy="46"
        r="28"
        fill="none"
        stroke="var(--seal-mark)"
        strokeOpacity=".5"
        strokeWidth="1.5"
      />
      <path
        d="M46 28 l5 13 13 5 -13 5 -5 13 -5 -13 -13 -5 13 -5 z"
        fill="var(--seal-mark)"
        fillOpacity=".8"
      />
    </svg>
  )
}

export function Heart({ style }: { style: React.CSSProperties }) {
  return (
    <svg className="heart" aria-hidden="true" viewBox="0 0 24 24" style={style}>
      <path
        d="M12 21 C5 15 2 11 2 7.5 C2 4.5 4.5 3 7 3 C9 3 11 4.2 12 6 C13 4.2 15 3 17 3 C19.5 3 22 4.5 22 7.5 C22 11 19 15 12 21 Z"
        fill="var(--heart)"
        stroke="var(--heart-line)"
        strokeWidth="1"
      />
    </svg>
  )
}
