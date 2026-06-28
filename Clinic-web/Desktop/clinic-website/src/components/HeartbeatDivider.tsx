interface HeartbeatDividerProps {
  className?: string
}

export default function HeartbeatDivider({ className = '' }: HeartbeatDividerProps) {
  return (
    <svg
      viewBox="0 0 400 28"
      preserveAspectRatio="none"
      className={`heartbeat-divider ${className}`}
      aria-hidden="true"
    >
      <polyline
        points="0,14 60,14 80,14 90,2 100,26 110,6 120,14 160,14 180,14 190,4 200,24 210,14 400,14"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="6 4"
        className="animate-pulseLine"
      />
    </svg>
  )
}
