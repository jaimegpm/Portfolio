import type { CSSProperties, ReactNode } from 'react'

import type { GameMap, Landscape } from '@/reshade/maps'

const LANDSCAPES: Record<Landscape, ReactNode> = {
  city: (
    <>
      <circle cx="126" cy="20" r="9" className="fill-(--glow)" />
      <path d="M0 40h22V28h20v18h16V22h24v26h18V34h22v12h38v44H0z" className="fill-(--far)" />
      <path d="M8 90V50h30v40zM58 90V38h34v52zM112 90V54h40v36z" className="fill-(--near)" />
      <path
        d="M14 56h6v6h-6zM26 56h6v6h-6zM14 68h6v6h-6zM65 45h7v7h-7zM78 45h7v7h-7zM78 58h7v7h-7zM120 60h8v6h-8zM136 60h8v6h-8z"
        className="fill-(--glow)"
      />
    </>
  ),
  forest: (
    <>
      <circle cx="40" cy="22" r="10" className="fill-(--glow)" />
      <path
        d="M20 54a15 15 0 1 1 1 0v36h-1zM62 48a13 13 0 1 1 1 0v42h-1zM104 52a16 16 0 1 1 1 0v38h-1zM146 48a13 13 0 1 1 1 0v42h-1z"
        className="fill-(--far)"
      />
      <path
        d="M38 62a17 17 0 1 1 5 0v28h-5zM84 68a14 14 0 1 1 5 0v22h-5zM126 60a18 18 0 1 1 5 0v30h-5z"
        className="fill-(--near)"
      />
    </>
  ),
  farm: (
    <>
      <circle cx="50" cy="26" r="11" className="fill-(--glow)" />
      <path d="M0 56h160v34H0z" className="fill-(--far)" />
      <path d="M76 76V40l20-16 20 16v36zM122 76V28a7 7 0 0 1 14 0v48z" className="fill-(--near)" />
      <path d="M89 76V54h14v22z" className="fill-(--sky)" />
      <path d="M10 64h4v26h-4zM26 60h4v30h-4zM42 64h4v26h-4zM58 60h4v30h-4z" className="fill-(--glow)" />
    </>
  ),
  lodge: (
    <>
      <circle cx="132" cy="22" r="8" className="fill-(--glow)" />
      <path d="M0 60 30 34l26 24 30-30 34 32 22-16 18 16v30H0z" className="fill-(--far)" />
      <path d="M30 78V54l22-16 22 16v24zM98 78V68a6 6 0 0 1 6-6h24a8 8 0 0 1 8 8v8z" className="fill-(--near)" />
      <path d="M46 78V62h12v16zM105 67h9v5h-9zM118 67h9v5h-9z" className="fill-(--glow)" />
    </>
  ),
}

function toVariables({ sky, far, near, ground, glow }: GameMap) {
  return { '--sky': sky, '--far': far, '--near': near, '--ground': ground, '--glow': glow } as CSSProperties
}

// A map of the game reduced to a few flat shapes.
export function MapScene({ map, className }: { map: GameMap; className?: string }) {
  return (
    <svg
      viewBox="0 0 160 90"
      preserveAspectRatio="xMidYMax slice"
      style={toVariables(map)}
      className={className}
      aria-hidden="true"
    >
      <path d="M0 0h160v90H0z" className="fill-(--sky)" />
      {LANDSCAPES[map.landscape]}
      <path d="M0 76h160v14H0z" className="fill-(--ground)" />
    </svg>
  )
}
