import { Check, ChevronsUpDown } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { TICKET_STATUSES } from '../types/ticket'
import type { TicketStatus } from '../types/ticket'

interface StatusSelectProps {
  id: string
  value: TicketStatus
  disabled?: boolean
  ariaInvalid?: boolean
  ariaDescribedBy?: string
  onChange: (status: TicketStatus) => void
}

const OPTION_HEIGHT_PX = 32

export function StatusSelect({
  id,
  value,
  disabled = false,
  ariaInvalid = false,
  ariaDescribedBy,
  onChange,
}: StatusSelectProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState(() =>
    TICKET_STATUSES.indexOf(value),
  )

  const containerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const listboxId = useId()

  useEffect(() => {
    if (!isOpen) return

    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  function openMenu(initialIndex?: number) {
    if (disabled) return
    const currentIndex = TICKET_STATUSES.indexOf(value)
    setHighlightedIndex(initialIndex ?? (currentIndex >= 0 ? currentIndex : 0))
    setIsOpen(true)
  }

  function selectOption(status: TicketStatus) {
    onChange(status)
    setIsOpen(false)
    triggerRef.current?.focus()
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (disabled) return

    if (!isOpen) {
      if (
        event.key === 'ArrowDown' ||
        event.key === 'ArrowUp' ||
        event.key === 'Enter' ||
        event.key === ' '
      ) {
        event.preventDefault()
        openMenu()
      }
      return
    }

    switch (event.key) {
      case 'ArrowDown': {
        event.preventDefault()
        setHighlightedIndex((prev) => (prev + 1) % TICKET_STATUSES.length)
        break
      }
      case 'ArrowUp': {
        event.preventDefault()
        setHighlightedIndex(
          (prev) => (prev - 1 + TICKET_STATUSES.length) % TICKET_STATUSES.length,
        )
        break
      }
      case 'Home': {
        event.preventDefault()
        setHighlightedIndex(0)
        break
      }
      case 'End': {
        event.preventDefault()
        setHighlightedIndex(TICKET_STATUSES.length - 1)
        break
      }
      case 'Enter':
      case ' ': {
        event.preventDefault()
        const selected = TICKET_STATUSES[highlightedIndex]
        if (selected) {
          selectOption(selected)
        }
        break
      }
      case 'Escape': {
        event.preventDefault()
        setIsOpen(false)
        triggerRef.current?.focus()
        break
      }
      case 'Tab': {
        setIsOpen(false)
        break
      }
    }
  }

  return (
    <div ref={containerRef} onKeyDown={handleKeyDown} className="relative">
      <button
        ref={triggerRef}
        id={id}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-invalid={ariaInvalid}
        aria-describedby={ariaDescribedBy}
        onClick={() => (isOpen ? setIsOpen(false) : openMenu())}
        className={`inline-flex h-8.5 min-w-[8.25rem] cursor-pointer items-center justify-between gap-2 rounded-lg border border-white/70 bg-gradient-to-b from-white/80 to-white/50 px-3 text-[13px] font-medium text-[#1d1d1f] shadow-[0_2px_6px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] ring-1 backdrop-blur-xl backdrop-saturate-150 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071e3] disabled:cursor-not-allowed disabled:bg-[#f5f5f7] disabled:text-[#86868b] disabled:shadow-none ${
          isOpen
            ? 'ring-2 ring-[#0071e3]/60'
            : 'ring-black/10 hover:from-white/95 hover:to-white/70 hover:ring-black/15'
        }`}
      >
        <span>{value}</span>
        <ChevronsUpDown
          className="h-3.5 w-3.5 shrink-0 text-[#6e6e73]"
          aria-hidden={true}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 z-30 mt-1.5 min-w-[10rem] rounded-xl border border-white/65 bg-white/55 p-1 shadow-[0_18px_40px_rgba(0,0,0,0.16),0_4px_12px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] ring-1 ring-black/10 backdrop-blur-2xl backdrop-saturate-180">
          <ul
            id={listboxId}
            role="listbox"
            aria-activedescendant={`${id}-option-${highlightedIndex}`}
            className="relative"
          >
            <span
              aria-hidden={true}
              style={{
                transform: `translateY(${highlightedIndex * OPTION_HEIGHT_PX}px)`,
              }}
              className="pointer-events-none absolute inset-x-0 top-0 h-8 rounded-[7px] bg-[#0071e3]/90 shadow-[0_2px_8px_rgba(0,113,227,0.35),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            />

            {TICKET_STATUSES.map((statusOption, index) => {
              const isSelected = statusOption === value
              const isHighlighted = index === highlightedIndex

              return (
                <li
                  key={statusOption}
                  id={`${id}-option-${index}`}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  onClick={() => selectOption(statusOption)}
                  className={`relative z-10 flex h-8 cursor-pointer items-center gap-2 rounded-[7px] px-2.5 text-[13px] font-medium transition-colors duration-150 select-none ${
                    isHighlighted ? 'text-white' : 'text-[#1d1d1f]'
                  }`}
                >
                  <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center">
                    {isSelected && (
                      <Check
                        className={`h-3.5 w-3.5 transition-colors duration-150 ${
                          isHighlighted ? 'text-white' : 'text-[#1d1d1f]'
                        }`}
                        aria-hidden={true}
                      />
                    )}
                  </span>
                  <span>{statusOption}</span>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </div>
  )
}
