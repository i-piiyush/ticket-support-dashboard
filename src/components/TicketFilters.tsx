import { useLayoutEffect, useRef, useState } from 'react'
import { TICKET_FILTERS } from '../types/ticket'
import type { TicketFilter } from '../types/ticket'

interface TicketFiltersProps {
  selectedFilter: TicketFilter
  counts: Record<TicketFilter, number>
  matchingCount: number
  isLoading: boolean
  onFilterChange: (filter: TicketFilter) => void
}

interface PillGeometry {
  left: number
  top: number
  width: number
  height: number
}

export function TicketFilters({
  selectedFilter,
  counts,
  matchingCount,
  isLoading,
  onFilterChange,
}: TicketFiltersProps) {
  const [hoveredFilter, setHoveredFilter] = useState<TicketFilter | null>(null)
  const [pillStyle, setPillStyle] = useState<PillGeometry | null>(null)
  const buttonRefs = useRef<Partial<Record<TicketFilter, HTMLButtonElement | null>>>({})

  const activeTarget = hoveredFilter ?? selectedFilter

  useLayoutEffect(() => {
    const targetButton = buttonRefs.current[activeTarget]
    if (!targetButton) return

    setPillStyle({
      left: targetButton.offsetLeft,
      top: targetButton.offsetTop,
      width: targetButton.offsetWidth,
      height: targetButton.offsetHeight,
    })
  }, [activeTarget, counts, isLoading])

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div
        role="group"
        aria-label="Filter tickets by status"
        onMouseLeave={() => setHoveredFilter(null)}
        className="relative inline-flex flex-wrap items-center gap-0.5 rounded-[11px] border border-white/60 bg-black/[0.05] p-1 shadow-[inset_0_1px_2px_rgba(0,0,0,0.05)] ring-1 ring-black/[0.06] backdrop-blur-xl backdrop-saturate-150"
      >
        {pillStyle && (
          <span
            aria-hidden={true}
            style={{
              width: `${pillStyle.width}px`,
              height: `${pillStyle.height}px`,
              transform: `translate3d(${pillStyle.left}px, ${pillStyle.top}px, 0)`,
            }}
            className="pointer-events-none absolute top-0 left-0 rounded-[7px] bg-white/75 shadow-[0_2px_8px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.95)] ring-1 ring-black/[0.05] backdrop-blur-xl transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          />
        )}

        {TICKET_FILTERS.map((filter) => {
          const isSelected = selectedFilter === filter
          const isTarget = activeTarget === filter
          return (
            <button
              key={filter}
              ref={(el) => {
                buttonRefs.current[filter] = el
              }}
              type="button"
              aria-pressed={isSelected}
              onMouseEnter={() => setHoveredFilter(filter)}
              onClick={() => onFilterChange(filter)}
              className={`relative z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-[7px] px-3 py-1 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071e3] sm:text-[13px] ${
                isTarget ? 'text-[#1d1d1f]' : 'text-[#6e6e73]'
              }`}
            >
              <span>{filter}</span>
              <span
                className={`tabular-nums text-xs ${
                  isTarget ? 'text-[#6e6e73]' : 'text-[#86868b]'
                }`}
              >
                {isLoading ? '-' : counts[filter]}
              </span>
            </button>
          )
        })}
      </div>

      <p aria-live="polite" className="text-xs text-[#6e6e73] sm:text-[13px]">
        Showing{' '}
        <span className="font-medium text-[#1d1d1f]">{selectedFilter}</span>
        {!isLoading && (
          <>
            {' '}
            (
            <span className="font-medium text-[#1d1d1f] tabular-nums">
              {matchingCount}
            </span>{' '}
            {matchingCount === 1 ? 'ticket' : 'tickets'})
          </>
        )}
      </p>
    </div>
  )
}
