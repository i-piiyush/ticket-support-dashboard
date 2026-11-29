import { AlertCircle, Loader2, RefreshCw } from 'lucide-react'
import type { FormEvent } from 'react'
import type { Ticket, TicketStatus } from '../types/ticket'
import { StatusBadge } from './StatusBadge'
import { StatusSelect } from './StatusSelect'

interface TicketCardProps {
  ticket: Ticket
  pendingStatus: TicketStatus
  isSaving: boolean
  error: string | null
  onPendingStatusChange: (ticketId: number, status: TicketStatus) => void
  onSave: (ticketId: number) => void
}

export function TicketCard({
  ticket,
  pendingStatus,
  isSaving,
  error,
  onPendingStatusChange,
  onSave,
}: TicketCardProps) {
  const hasUnsavedChange = pendingStatus !== ticket.status
  const selectId = `ticket-status-${ticket.id}`
  const errorId = `ticket-error-${ticket.id}`

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!isSaving && hasUnsavedChange) {
      onSave(ticket.id)
    }
  }

  return (
    <article className="px-5 py-4">
      <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[#6e6e73] tabular-nums">
              #{ticket.id}
            </span>
            <StatusBadge status={ticket.status} />
            {hasUnsavedChange && (
              <span className="inline-flex items-center rounded-full bg-[#f5f5f7] px-2.5 py-0.5 text-xs font-medium text-[#6e6e73] ring-1 ring-black/6">
                Pending: {pendingStatus}
              </span>
            )}
          </div>
          <h3 className="mt-1.5 text-[15px] font-medium tracking-[-0.01em] text-[#1d1d1f]">
            {ticket.title}
          </h3>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-2 sm:flex-row sm:items-center"
        >
          <div className="flex items-center gap-2">
            <label htmlFor={selectId} className="sr-only">
              Status for ticket #{ticket.id}: {ticket.title}
            </label>
            <StatusSelect
              id={selectId}
              value={pendingStatus}
              disabled={isSaving}
              ariaInvalid={Boolean(error)}
              ariaDescribedBy={error ? errorId : undefined}
              onChange={(status) => onPendingStatusChange(ticket.id, status)}
            />

            <button
              type="submit"
              disabled={isSaving || !hasUnsavedChange}
              aria-busy={isSaving}
              className={`inline-flex h-8.5 min-w-[5.25rem] cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3.5 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071e3] disabled:cursor-not-allowed disabled:opacity-35 ${
                error
                  ? 'bg-[#d70015] text-white hover:bg-[#b80012]'
                  : 'bg-[#0071e3] text-white hover:bg-[#0077ed]'
              }`}
            >
              {isSaving ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden={true} />
                  <span>Saving...</span>
                </>
              ) : error ? (
                <>
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden={true} />
                  <span>Retry</span>
                </>
              ) : (
                <span>Save</span>
              )}
              <span className="sr-only"> status for ticket #{ticket.id}</span>
            </button>
          </div>
        </form>
      </div>

      {error && (
        <div
          id={errorId}
          role="alert"
          className="mt-3 flex items-center gap-2 rounded-xl bg-[#d70015]/8 px-3 py-2 text-[13px] text-[#b80012]"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden={true} />
          <span>{error}</span>
        </div>
      )}
    </article>
  )
}
