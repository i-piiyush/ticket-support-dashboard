import { useCallback, useEffect, useMemo, useState } from 'react'
import { DashboardHeader } from './components/DashboardHeader'
import { TicketFilters } from './components/TicketFilters'
import { TicketList } from './components/TicketList'
import { TicketStats } from './components/TicketStats'
import { fetchTickets, updateTicketStatus } from './lib/api'
import type { Ticket, TicketFilter, TicketStatus } from './types/ticket'

export function App() {
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [fetchError, setFetchError] = useState<string | null>(null)
  const [selectedFilter, setSelectedFilter] = useState<TicketFilter>('All')

  const [pendingStatuses, setPendingStatuses] = useState<
    Record<number, TicketStatus>
  >({})
  const [savingIds, setSavingIds] = useState<Record<number, boolean>>({})
  const [saveErrors, setSaveErrors] = useState<Record<number, string | null>>({})

  useEffect(() => {
    let cancelled = false

    fetchTickets()
      .then((data) => {
        if (cancelled) return
        setTickets(data)
        setPendingStatuses(
          Object.fromEntries(data.map((ticket) => [ticket.id, ticket.status])),
        )
      })
      .catch((err: unknown) => {
        if (cancelled) return
        const message =
          err instanceof Error
            ? err.message
            : 'Failed to load support tickets. Please try again.'
        setFetchError(message)
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [])

  const handleRetryFetch = useCallback(async () => {
    setIsLoading(true)
    setFetchError(null)

    try {
      const data = await fetchTickets()
      setTickets(data)
      setPendingStatuses(
        Object.fromEntries(data.map((ticket) => [ticket.id, ticket.status])),
      )
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Failed to load support tickets. Please try again.'
      setFetchError(message)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const filterCounts = useMemo<Record<TicketFilter, number>>(() => {
    return {
      All: tickets.length,
      Open: tickets.filter((ticket) => ticket.status === 'Open').length,
      'In Progress': tickets.filter((ticket) => ticket.status === 'In Progress')
        .length,
      Resolved: tickets.filter((ticket) => ticket.status === 'Resolved').length,
    }
  }, [tickets])

  const filteredTickets = useMemo(() => {
    if (selectedFilter === 'All') {
      return tickets
    }
    return tickets.filter((ticket) => ticket.status === selectedFilter)
  }, [tickets, selectedFilter])

  const handlePendingStatusChange = useCallback(
    (ticketId: number, status: TicketStatus) => {
      setPendingStatuses((prev) => ({
        ...prev,
        [ticketId]: status,
      }))
      setSaveErrors((prev) => {
        if (!prev[ticketId]) return prev
        return {
          ...prev,
          [ticketId]: null,
        }
      })
    },
    [],
  )

  const handleSave = useCallback(
    async (ticketId: number) => {
      if (savingIds[ticketId]) {
        return
      }

      const targetTicket = tickets.find((ticket) => ticket.id === ticketId)
      if (!targetTicket) {
        return
      }

      const nextStatus = pendingStatuses[ticketId] ?? targetTicket.status
      if (nextStatus === targetTicket.status) {
        return
      }

      setSavingIds((prev) => ({ ...prev, [ticketId]: true }))
      setSaveErrors((prev) => ({ ...prev, [ticketId]: null }))

      try {
        const updatedTicket = await updateTicketStatus(ticketId, nextStatus)
        setTickets((prev) =>
          prev.map((ticket) =>
            ticket.id === ticketId ? updatedTicket : ticket,
          ),
        )
        setPendingStatuses((prev) => ({
          ...prev,
          [ticketId]: updatedTicket.status,
        }))
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : 'Failed to save status. Please try again.'
        setSaveErrors((prev) => ({
          ...prev,
          [ticketId]: message,
        }))
      } finally {
        setSavingIds((prev) => ({ ...prev, [ticketId]: false }))
      }
    },
    [pendingStatuses, savingIds, tickets],
  )

  return (
    <div className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f] antialiased">
      <DashboardHeader />

      <main className="mx-auto max-w-4xl space-y-7 px-4 py-8 sm:px-6">
        <TicketStats tickets={tickets} isLoading={isLoading} />

        <section aria-labelledby="tickets-heading" className="space-y-4">
          <h2
            id="tickets-heading"
            className="text-[19px] font-semibold tracking-[-0.02em] text-[#1d1d1f]"
          >
            Support Tickets
          </h2>

          <TicketFilters
            selectedFilter={selectedFilter}
            counts={filterCounts}
            matchingCount={filteredTickets.length}
            isLoading={isLoading}
            onFilterChange={setSelectedFilter}
          />

          <TicketList
            tickets={filteredTickets}
            selectedFilter={selectedFilter}
            isLoading={isLoading}
            fetchError={fetchError}
            pendingStatuses={pendingStatuses}
            savingIds={savingIds}
            saveErrors={saveErrors}
            onPendingStatusChange={handlePendingStatusChange}
            onSave={(ticketId) => {
              void handleSave(ticketId)
            }}
            onResetFilter={() => setSelectedFilter('All')}
            onRetryFetch={() => {
              void handleRetryFetch()
            }}
          />
        </section>
      </main>
    </div>
  )
}

export default App
