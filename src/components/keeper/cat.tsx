import * as React from 'react'

import { content } from '@/content/fr'

/** A short animation the cat plays once. */
export type CatAction = 'wink' | 'ears' | 'tilt' | 'blep' | 'wave' | 'boop'
/** A lasting expression. */
export type CatMood = 'smug' | 'happy'

const OUTLINE = 'var(--ink)'

/**
 * The keeper's portrait. Her pupils follow the pointer; `action` and `mood` are class names the
 * stylesheet animates (src/styles/keeper.css).
 */
export function Cat({ action, mood }: { action: CatAction | null; mood: CatMood | null }) {
  const ref = React.useRef<SVGSVGElement>(null)

  React.useEffect(() => {
    const look = (event: PointerEvent) => {
      const svg = ref.current
      if (!svg) return
      const box = svg.getBoundingClientRect()
      const dx = event.clientX - (box.left + box.width / 2)
      const dy = event.clientY - (box.top + box.height / 2)
      const distance = Math.hypot(dx, dy) || 1
      const reach = Math.min(1, distance / 160)
      svg.style.setProperty('--look-x', `${((dx / distance) * 3.5 * reach).toFixed(2)}px`)
      svg.style.setProperty('--look-y', `${((dy / distance) * 2.5 * reach).toFixed(2)}px`)
    }
    window.addEventListener('pointermove', look)
    window.addEventListener('pointerdown', look)
    return () => {
      window.removeEventListener('pointermove', look)
      window.removeEventListener('pointerdown', look)
    }
  }, [])

  const className = ['cat', action, mood].filter(Boolean).join(' ')

  return (
    <svg
      ref={ref}
      className={className}
      role="img"
      aria-label={content.keeper.portraitAlt}
      viewBox="0 0 150 150"
    >
      <path
        className="tail"
        d="M102 132 C134 130 142 106 130 90 C126 85 119 90 123 96 C129 106 122 117 100 119 Z"
        fill="var(--cat-fur-dark)"
        stroke={OUTLINE}
        strokeWidth="2"
      />
      <path
        d="M44 152 C44 124 58 112 75 112 C92 112 106 124 106 152 Z"
        fill="var(--cat-fur)"
        stroke={OUTLINE}
        strokeWidth="2"
      />
      <path d="M64 152 C64 132 69 124 75 124 C81 124 86 132 86 152 Z" fill="var(--cat-cream)" />
      <g className="head">
        <g className="ear ear-l">
          <path
            d="M34 58 L26 16 L64 38 Z"
            fill="var(--cat-fur)"
            stroke={OUTLINE}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M38 48 L34 28 L52 39 Z" fill="var(--cat-ear)" />
        </g>
        <g className="ear ear-r">
          <path
            d="M116 58 L124 16 L86 38 Z"
            fill="var(--cat-fur)"
            stroke={OUTLINE}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M112 48 L116 28 L98 39 Z" fill="var(--cat-ear)" />
        </g>
        <ellipse
          cx="75"
          cy="76"
          rx="50"
          ry="42"
          fill="var(--cat-fur)"
          stroke={OUTLINE}
          strokeWidth="2"
        />
        <path
          d="M75 35 V48 M63 37 L66 49 M87 37 L84 49 M27 70 L38 73 M26 82 L38 82 M123 70 L112 73 M124 82 L112 82"
          stroke="var(--cat-stripe)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <ellipse cx="75" cy="95" rx="23" ry="15" fill="var(--cat-cream)" />
        <ellipse cx="40" cy="94" rx="7" ry="4" fill="var(--cat-blush)" opacity=".55" />
        <ellipse cx="110" cy="94" rx="7" ry="4" fill="var(--cat-blush)" opacity=".55" />
        <g className="open">
          <Eye side="l" cx={54} />
          <Eye side="r" cx={96} />
          <g className="lids">
            <path d="M38 54 H70 V63.5 L38 66.5 Z" fill="var(--cat-fur)" />
            <path d="M40 66.3 L68.5 63.7" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
            <path d="M112 54 H80 V63.5 L112 66.5 Z" fill="var(--cat-fur)" />
            <path d="M110 66.3 L81.5 63.7" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>
        <g className="shut">
          <path
            d="M43 78 Q54 64 65 78 M85 78 Q96 64 107 78"
            fill="none"
            stroke={OUTLINE}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
        <ellipse
          className="tongue"
          cx="76"
          cy="103"
          rx="4"
          ry="5.5"
          fill="var(--cat-tongue)"
          stroke={OUTLINE}
          strokeWidth="1"
        />
        <path
          d="M70 88 H80 L75 94 Z"
          fill="var(--cat-nose)"
          stroke={OUTLINE}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M75 94 V97.5 M75 97.5 Q69 103 62 98.5 M75 97.5 Q82 104.5 92 95"
          fill="none"
          stroke={OUTLINE}
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M82.5 100.3 L86 99 L84.8 104 Z"
          fill="var(--cat-shine)"
          stroke={OUTLINE}
          strokeWidth=".8"
          strokeLinejoin="round"
        />
        <path
          d="M56 94 L24 89 M56 98 L24 101 M94 94 L126 89 M94 98 L126 101"
          stroke="var(--cat-cream)"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </g>
      <g className="paw">
        <ellipse
          cx="116"
          cy="132"
          rx="12"
          ry="16"
          fill="var(--cat-fur)"
          stroke={OUTLINE}
          strokeWidth="2"
        />
        <path
          d="M111 120 V126 M116 118.5 V125 M121 120 V126"
          stroke={OUTLINE}
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <ellipse cx="116" cy="134" rx="5" ry="4" fill="var(--cat-ear)" />
      </g>
    </svg>
  )
}

function Eye({ side, cx }: { side: 'l' | 'r'; cx: number }) {
  return (
    <g className={`wink-${side}`}>
      <g className="eye">
        <ellipse
          cx={cx}
          cy="75"
          rx="13"
          ry="14"
          fill="var(--cat-iris)"
          stroke={OUTLINE}
          strokeWidth="1.6"
        />
        <g className="pupil">
          <ellipse cx={cx} cy="76" rx="8.5" ry="11" fill="var(--cat-pupil)" />
          <circle cx={cx - 4} cy="71" r="3.6" fill="var(--cat-shine)" />
          <circle cx={cx + 3.5} cy="80" r="1.5" fill="var(--cat-shine)" />
        </g>
      </g>
    </g>
  )
}
