// Line icons for the Start Here wizard. Every one is decoration beside real text.

const PATHS = {
  arrow: 'M5 12h14M13 6l6 6-6 6',
  back: 'M19 12H5M11 6l-6 6 6 6',
  up: 'M12 19V5M6 11l6-6 6 6',
  down: 'M12 5v14M6 13l6 6 6-6',
  unfold: 'M6 9l6 6 6-6',
  check: 'M5 12.5l4.5 4.5L19 7.5',
}

type Props = { name: keyof typeof PATHS; size?: number; stroke?: number }

/** `arrow` and `back` point along the reading direction, so they flip in RTL (index.css). */
export function Icon({ name, size = 18, stroke = 2 }: Props) {
  return (
    <svg
      className={name === 'arrow' || name === 'back' ? 'wz-flip' : undefined}
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={PATHS[name]} />
    </svg>
  )
}

export function Compass() {
  return (
    <svg
      aria-hidden="true"
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9" />
      <polygon points="16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9" />
    </svg>
  )
}

export function Grip() {
  return (
    <svg aria-hidden="true" width="18" height="24" viewBox="0 0 18 24" fill="currentColor">
      {[5, 12, 19].flatMap((y) => [5, 13].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.8" />))}
    </svg>
  )
}
