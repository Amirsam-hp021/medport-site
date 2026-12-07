import { useEffect, useRef } from 'react'

/**
 * Decorative background: glass "ball and tube" molecules, the motif from the Medport box art,
 * drawn as SVG so they stay sharp at any size. Fixed behind the 3D layer, faint, with a slow
 * scroll parallax (off with prefers-reduced-motion). Colors come from CSS variables (--mol-*).
 */

type Node = [x: number, y: number, r: number]
interface Cluster {
  nodes: Node[]
  bonds: [number, number][]
}

// Coordinates in a 1000 × 1000 box per cluster.
const CLUSTERS: Record<'a' | 'b' | 'c', Cluster> = {
  a: {
    nodes: [
      [300, 330, 150],
      [620, 210, 95],
      [560, 560, 120],
      [860, 420, 70],
      [230, 720, 85],
      [780, 760, 60],
    ],
    bonds: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 4],
      [2, 5],
      [1, 2],
    ],
  },
  b: {
    nodes: [
      [520, 470, 170],
      [200, 260, 90],
      [820, 230, 105],
      [800, 760, 80],
      [260, 780, 65],
    ],
    bonds: [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
    ],
  },
  c: {
    nodes: [
      [330, 500, 120],
      [700, 380, 80],
      [690, 720, 60],
    ],
    bonds: [
      [0, 1],
      [0, 2],
    ],
  },
}

function Bond({ a, b }: { a: Node; b: Node }) {
  const [x1, y1, r1] = a
  const [x2, y2, r2] = b
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len
  const uy = (y2 - y1) / len
  // Tube runs between the sphere surfaces; a short darker collar where it enters each sphere.
  const s = [x1 + ux * r1 * 0.85, y1 + uy * r1 * 0.85]
  const e = [x2 - ux * r2 * 0.85, y2 - uy * r2 * 0.85]
  const w = Math.min(r1, r2) * 0.32
  const collar = w * 1.2
  return (
    <g>
      <line x1={s[0]} y1={s[1]} x2={e[0]} y2={e[1]} className="mol-tube" strokeWidth={w} />
      <line
        x1={s[0] - uy * w * 0.22}
        y1={s[1] + ux * w * 0.22 - w * 0.18}
        x2={e[0] - uy * w * 0.22}
        y2={e[1] + ux * w * 0.22 - w * 0.18}
        className="mol-tube-hi"
        strokeWidth={w * 0.22}
      />
      <line x1={s[0]} y1={s[1]} x2={s[0] + ux * collar} y2={s[1] + uy * collar} className="mol-collar" strokeWidth={w * 1.08} />
      <line x1={e[0]} y1={e[1]} x2={e[0] - ux * collar} y2={e[1] - uy * collar} className="mol-collar" strokeWidth={w * 1.08} />
    </g>
  )
}

function Sphere({ n }: { n: Node }) {
  const [x, y, r] = n
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="url(#mol-body)" />
      <circle r={r} fill="url(#mol-shade)" />
      <circle r={r * 0.985} fill="none" stroke="url(#mol-rim)" strokeWidth={r * 0.05} />
      <ellipse cx={-r * 0.36} cy={-r * 0.4} rx={r * 0.3} ry={r * 0.15} transform={`rotate(-38 ${-r * 0.36} ${-r * 0.4})`} className="mol-hi" />
      <circle cx={r * 0.42} cy={r * 0.5} r={r * 0.07} className="mol-spec" />
    </g>
  )
}

function ClusterSvg({ id }: { id: keyof typeof CLUSTERS }) {
  const c = CLUSTERS[id]
  return (
    <svg className={`mol mol-${id}`} viewBox="0 0 1000 1000" aria-hidden="true" focusable="false">
      {c.bonds.map(([i, j]) => (
        <Bond key={`${i}-${j}`} a={c.nodes[i]} b={c.nodes[j]} />
      ))}
      {c.nodes.map((n, i) => (
        <Sphere key={i} n={n} />
      ))}
    </svg>
  )
}

export function Molecules() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const update = () => {
      raf = 0
      root.current?.style.setProperty('--mol-scroll', String(window.scrollY))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="molecules" ref={root} aria-hidden="true">
      {/* Shared gradients; objectBoundingBox units so every sphere gets the same glass look. */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <radialGradient id="mol-body" cx="50%" cy="50%" r="50%">
            <stop offset="0%" className="mol-s-core" />
            <stop offset="72%" className="mol-s-mid" />
            <stop offset="94%" className="mol-s-edge" />
            <stop offset="100%" className="mol-s-out" />
          </radialGradient>
          <radialGradient id="mol-shade" cx="68%" cy="72%" r="55%">
            <stop offset="0%" className="mol-s-shade" />
            <stop offset="100%" className="mol-s-clear" />
          </radialGradient>
          <linearGradient id="mol-rim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" className="mol-s-rim-a" />
            <stop offset="55%" className="mol-s-clear" />
            <stop offset="100%" className="mol-s-rim-b" />
          </linearGradient>
        </defs>
      </svg>
      <ClusterSvg id="a" />
      <ClusterSvg id="b" />
      <ClusterSvg id="c" />
    </div>
  )
}
