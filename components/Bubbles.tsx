// [sol %, boyut px, gecikme sn, süre sn]
const BUBBLES = [
  [6, 26, 0, 13],
  [18, 12, 5, 10],
  [31, 44, 9, 17],
  [47, 16, 2, 11],
  [58, 30, 7, 15],
  [71, 10, 4, 9],
  [82, 52, 1, 19],
  [92, 20, 11, 12],
]

export function Bubbles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {BUBBLES.map(([left, size, delay, duration]) => (
        <span
          key={left}
          className="floating-bubble"
          style={{ left: `${left}%`, width: size, height: size, animationDelay: `-${delay}s`, animationDuration: `${duration}s` }}
        />
      ))}
    </div>
  )
}
