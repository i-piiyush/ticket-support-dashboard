import type { Ticket } from '../types/ticket'

interface TicketStatsProps {
  tickets: Ticket[]
  isLoading: boolean
}

interface StatItem {
  label: string
  value: number
  dotClass: string
}

export function TicketStats({ tickets, isLoading }: TicketStatsProps) {
  const stats: StatItem[] = [
    {
      label: 'Total Tickets',
      value: tickets.length,
      dotClass: 'bg-[#1d1d1f]',
    },
    {
      label: 'Open Tickets',
      value: tickets.filter((t) => t.status === 'Open').length,
      dotClass: 'bg-[#0071e3]',
    },
    {
      label: 'In Progress Tickets',
      value: tickets.filter((t) => t.status === 'In Progress').length,
      dotClass: 'bg-amber-500',
    },
    {
      label: 'Resolved Tickets',
      value: tickets.filter((t) => t.status === 'Resolved').length,
      dotClass: 'bg-emerald-600',
    },
  ]

  return (
    <section aria-labelledby="overview-heading">
      <h2 id="overview-heading" className="sr-only">
        Ticket Overview
      </h2>
      <div className="grid grid-cols-2 divide-x divide-y divide-black/6 overflow-hidden rounded-2xl bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04)] ring-1 ring-black/6 sm:grid-cols-4 sm:divide-y-0">
        {stats.map(({ label, value, dotClass }) => (
          <div key={label} className="px-4 py-4 sm:px-5">
            <div className="flex items-center gap-2">
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${dotClass}`}
                aria-hidden={true}
              />
              <p className="text-xs font-medium text-[#6e6e73]">{label}</p>
            </div>
            <div className="mt-2">
              {isLoading ? (
                <div
                  className="h-8 w-10 animate-pulse rounded-md bg-black/8"
                  aria-hidden={true}
                />
              ) : (
                <p className="text-[28px] leading-tight font-semibold tracking-[-0.025em] text-[#1d1d1f] tabular-nums">
                  {value}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
