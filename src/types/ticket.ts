export const TICKET_STATUSES = ['Open', 'In Progress', 'Resolved'] as const

export type TicketStatus = (typeof TICKET_STATUSES)[number]

export type TicketFilter = 'All' | TicketStatus

export const TICKET_FILTERS: readonly TicketFilter[] = ['All', ...TICKET_STATUSES]

export interface Ticket {
  id: number
  title: string
  status: TicketStatus
}
