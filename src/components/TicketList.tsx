import { AlertTriangle, Inbox, RefreshCw } from 'lucide-react'
import type { Ticket, TicketFilter, TicketStatus } from '../types/ticket'
import { TicketCard } from './TicketCard'

interface TicketListProps {
  tickets: Ticket[]
  selectedFilter: TicketFilter
  isLoading: boolean
  fetchError: string | null
  pendingStatuses: Record<number, TicketStatus>
  savingIds: Record<number, boolean>
  saveErrors: Record<number, string | null>
  onPendingStatusChange: (ticketId: number, status: TicketStatus) => void
  onSave: (ticketId: number) => void
  onResetFilter: () => void
  onRetryFetch: () => void
}

function TicketSkeleton() {
  return (
    <div className="px-5 py-4" aria-hidden="true">
      <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="h-4 w-9 animate-pulse rounded bg-black/8" />
            <div className="h-5 w-20 animate-pulse rounded-full bg-black/8" />
          </div>
          <div className="h-5 w-56 animate-pulse rounded-md bg-black/8" />
        </div>
        <div className="flex items-center gap-2">
          <div className="h-8.5 w-28 animate-pulse rounded-lg bg-black/8" />
          <div className="h-8.5 w-18 animate-pulse rounded-lg bg-black/8" />
        </div>
      </div>
    </div>
  )
}

export function TicketList({
  tickets,
  selectedFilter,
  isLoading,
  fetchError,
  pendingStatuses,
  savingIds,
  saveErrors,
  onPendingStatusChange,
  onSave,
  onResetFilter,
  onRetryFetch,
}: TicketListProps) {
  if (isLoading) {
    return (
      <div
        aria-busy="true"
        aria-label="Loading support tickets"
        className="divide-y divide-black/6 overflow-hidden rounded-2xl bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04)] ring-1 ring-black/6"
      >
        <p className="sr-only">Loading support tickets...</p>
        <TicketSkeleton />
        <TicketSkeleton />
        <TicketSkeleton />
      </div>
    )
  }

  if (fetchError) {
    return (
      <div
        role="alert"
        className="flex flex-col items-center justify-center rounded-2xl bg-white px-6 py-10 text-center shadow-[0_1px_3px_rgba(0,0,0,0.04)] ring-1 ring-[#d70015]/20"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d70015]/10 text-[#d70015]">
          <AlertTriangle className="h-5 w-5" aria-hidden={true} />
        </div>
        <h3 className="mt-3 text-sm font-semibold text-[#1d1d1f]">
          Unable to load tickets
        </h3>
        <p className="mt-1 text-[13px] text-[#6e6e73]">{fetchError}</p>
        <button
          type="button"
          onClick={onRetryFetch}
          className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#0071e3] px-3.5 py-1.5 text-[13px] font-medium text-white transition-colors hover:bg-[#0077ed] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071e3]"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden={true} />
          <span>Try again</span>
        </button>
      </div>
    )
  }

  if (tickets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl bg-white px-6 py-12 text-center shadow-[0_1px_3px_rgba(0,0,0,0.04)] ring-1 ring-black/6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f5f5f7] text-[#6e6e73]">
          <Inbox className="h-5 w-5" aria-hidden={true} />
        </div>
        <p className="mt-3 text-sm font-semibold text-[#1d1d1f]">
          No tickets found for this status.
        </p>
        <p className="mt-1 text-[13px] text-[#6e6e73]">
          No tickets are currently marked as {selectedFilter}.
        </p>
        {selectedFilter !== 'All' && (
          <button
            type="button"
            onClick={onResetFilter}
            className="mt-4 inline-flex cursor-pointer items-center rounded-lg bg-[#f5f5f7] px-3.5 py-1.5 text-[13px] font-medium text-[#1d1d1f] transition-colors hover:bg-[#e8e8ed] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071e3]"
          >
            View All Tickets
          </button>
        )}
      </div>
    )
  }

  return (
    <ul className="divide-y divide-black/6 rounded-2xl bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04)] ring-1 ring-black/6">
      {tickets.map((ticket) => (
        <li key={ticket.id}>
          <TicketCard
            ticket={ticket}
            pendingStatus={pendingStatuses[ticket.id] ?? ticket.status}
            isSaving={Boolean(savingIds[ticket.id])}
            error={saveErrors[ticket.id] ?? null}
            onPendingStatusChange={onPendingStatusChange}
            onSave={onSave}
          />
        </li>
      ))}
    </ul>
  )
}
