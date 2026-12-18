import { useState } from 'react'

// Project cross-sections of a twisted tube. Each ring lies in the normal
// plane of the centreline, with a smoothly varying radius.
function rings(mode: number) {
  const { sin, cos, PI, hypot } = Math
  const curve = (t: number) => {
    const k = [3, 2, 5][mode]
    const r = 121 + [32, 36, 17][mode] * cos(k * t)
    const a = t + 0.34
    return [
      r * cos(a),
      0.78 * r * sin(a) + 45 * sin(k * t),
      86 * sin(k * t) - ((46 * r) / 121) * sin(a),
    ]
  }
  return Array.from({ length: 144 }, (_, i) => {
    const t = (i * PI) / 72
    const [x, y, z] = curve(t)
    const [dx, dy, dz] = curve(t + 0.001).map((v, j) => v - [x, y, z][j])
    const l = hypot(dx, dy) || 1
    const h = hypot(l, dz)
    const size = 55 + 12 * cos(3 * t + 0.4)
    const points = Array.from({ length: 64 }, (_, j) => {
      const a = (j * PI) / 32
      const u = (size * cos(a)) / l
      const v = (size * sin(a) * dz) / (l * h)
      return [
        (x - dy * u + dx * v).toFixed(1),
        (y + dx * u + dy * v).toFixed(1),
      ].join(',')
    })
    return { z, path: 'M' + points.join('L') + 'Z' }
  }).sort((a, b) => a.z - b.z)
}

const forms = ['Trefoil', 'Orbit', 'Ripple'].map((name, i) => ({
  name,
  lines: rings(i),
}))

export default function Geometry() {
  const [index, setIndex] = useState(0)
  return (
    <figure>
      <svg viewBox="-230 -215 460 430" aria-hidden="true">
        <g
          key={index}
          className="shape"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.15"
        >
          {forms[index].lines.map(({ path, z }, i) => (
            <path key={i} d={path} opacity={0.74 + z / 620} />
          ))}
        </g>
      </svg>
      <figcaption>
        <span aria-live="polite">
          Fig. 0{index + 1} / {forms[index].name}
        </span>
        <button
          aria-label="Previous shape"
          onClick={() => setIndex((index + 2) % 3)}
        >
          ←
        </button>
        <button
          aria-label="Next shape"
          onClick={() => setIndex((index + 1) % 3)}
        >
          →
        </button>
      </figcaption>
    </figure>
  )
}
