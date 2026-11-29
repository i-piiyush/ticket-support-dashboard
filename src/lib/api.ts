import type { Ticket, TicketStatus } from '../types/ticket'

const INITIAL_TICKETS: readonly Ticket[] = [
  { id: 101, title: 'Invoice PDF fails to download', status: 'Open' },
  { id: 102, title: 'Update billing contact', status: 'In Progress' },
  { id: 103, title: 'Duplicate confirmation email', status: 'Resolved' },
]

let mockTickets: Ticket[] = INITIAL_TICKETS.map((ticket) => ({ ...ticket }))
let hasFailedFirstSave = false

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

export interface FetchTicketsOptions {
  shouldFail?: boolean
}

/**
 * Fetches the initial list of support tickets after an ~800ms simulated network delay.
 */
export async function fetchTickets(options?: FetchTicketsOptions): Promise<Ticket[]> {
  await delay(800)

  if (options?.shouldFail) {
    throw new Error('Failed to load support tickets. Please try again.')
  }

  return mockTickets.map((ticket) => ({ ...ticket }))
}

/**
 * Updates a ticket's status after an ~500ms simulated network delay.
 * Deterministically fails on the first save attempt per page load and succeeds on retry.
 */
export async function updateTicketStatus(
  ticketId: number,
  newStatus: TicketStatus,
): Promise<Ticket> {
  await delay(500)

  if (!hasFailedFirstSave) {
    hasFailedFirstSave = true
    throw new Error('Failed to save status. Please try again.')
  }

  const target = mockTickets.find((ticket) => ticket.id === ticketId)
  if (!target) {
    throw new Error(`Ticket #${ticketId} was not found.`)
  }

  const updatedTicket: Ticket = {
    ...target,
    status: newStatus,
  }

  mockTickets = mockTickets.map((ticket) =>
    ticket.id === ticketId ? updatedTicket : ticket,
  )

  return { ...updatedTicket }
}
