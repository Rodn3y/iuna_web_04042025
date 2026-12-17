// Simple sketches of the four common camera setups, the same drawings as in the PDF questionnaire.
// Coordinates are in a 96 x 58 box with the origin at the bottom left (y axis flipped below).

const STEEL = "#8A9099"
const DARK = "#16181D"
const GREY = "#5F6670"
const ORANGE = "#EA580C"
const AMBER = "#F59E0B"

function Part({ cx, cy, w }: { cx: number; cy: number; w: number }) {
  return (
    <g fill={STEEL}>
      <rect x={cx - w / 2} y={cy - 1.5} width={w} height={3} />
      <rect x={cx - w * 0.3 - 2} y={cy + 1.5} width={4} height={6} />
      <rect x={cx - 2} y={cy - 7.5} width={4} height={6} />
      <rect x={cx + w * 0.3 - 2} y={cy + 1.5} width={4} height={6} />
    </g>
  )
}

function Camera({ x, y, angle, cone = 15 }: { x: number; y: number; angle: number; cone?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d={`M6 0 L${6 + cone} 5.5 L${6 + cone} -5.5 Z`} fill={AMBER} fillOpacity={0.35} />
      <rect x={-4} y={-3} width={7} height={6} fill={DARK} />
      <rect x={3} y={-2} width={3} height={4} fill={GREY} />
    </g>
  )
}

function Robot({ bx, by, elbow, wrist }: { bx: number; by: number; elbow: [number, number]; wrist: [number, number] }) {
  const joints: [number, number][] = [[bx, by + 4], elbow, wrist]
  return (
    <g>
      <rect x={bx - 7} y={by} width={14} height={3} fill={DARK} />
      <polyline
        points={joints.map((point) => point.join(",")).join(" ")}
        fill="none"
        stroke={ORANGE}
        strokeWidth={4.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {joints.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={2} fill={DARK} />
      ))}
    </g>
  )
}

export type SetupId = "cell" | "presented" | "static" | "on-robot"

export function SetupSketch({ setup, className = "" }: { setup: SetupId; className?: string }) {
  return (
    <svg viewBox="0 0 96 58" className={className} aria-hidden="true">
      <g transform="translate(0 58) scale(1 -1)">
        {setup === "on-robot" && (
          <>
            <Part cx={68} cy={14} w={44} />
            <Robot bx={18} by={3} elbow={[12, 34]} wrist={[42, 42]} />
            <Camera x={47} y={38} angle={-55} />
          </>
        )}
        {setup === "static" && (
          <>
            <line x1={14} y1={53} x2={82} y2={53} stroke={GREY} strokeWidth={1.5} />
            {[26, 48, 70].map((x) => (
              <Camera key={x} x={x} y={48} angle={-90} cone={20} />
            ))}
            <Part cx={48} cy={14} w={58} />
          </>
        )}
        {setup === "presented" && (
          <>
            <polyline points="86,3 86,53 62,53" fill="none" stroke={GREY} strokeWidth={1.5} />
            <Camera x={62} y={48} angle={-90} cone={13} />
            <Robot bx={16} by={3} elbow={[14, 32]} wrist={[38, 24]} />
            <Part cx={60} cy={24} w={36} />
          </>
        )}
        {setup === "cell" && (
          <>
            <rect x={4} y={1} width={88} height={55} fill="none" stroke={GREY} strokeWidth={1} strokeDasharray="3 2" />
            <Part cx={48} cy={13} w={30} />
            <Robot bx={16} by={4} elbow={[13, 32]} wrist={[31, 39]} />
            <Camera x={35} y={35} angle={-50} cone={12} />
            <Robot bx={80} by={4} elbow={[83, 32]} wrist={[65, 39]} />
            <Camera x={61} y={35} angle={-130} cone={12} />
          </>
        )}
      </g>
    </svg>
  )
}
