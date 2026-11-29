import { CheckCircle2, CircleDot, Clock } from 'lucide-react'
import type { ComponentType } from 'react'
import type { TicketStatus } from '../types/ticket'

interface StatusStyle {
  badgeClass: string
  Icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
}

const STATUS_STYLES: Record<TicketStatus, StatusStyle> = {
  Open: {
    badgeClass: 'bg-[#0071e3]/10 text-[#005bb5]',
    Icon: CircleDot,
  },
  'In Progress': {
    badgeClass: 'bg-amber-500/12 text-amber-800',
    Icon: Clock,
  },
  Resolved: {
    badgeClass: 'bg-emerald-600/10 text-emerald-700',
    Icon: CheckCircle2,
  },
}

interface StatusBadgeProps {
  status: TicketStatus
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const { badgeClass, Icon } = STATUS_STYLES[status]

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${badgeClass}`}
    >
      <Icon className="h-3 w-3 shrink-0" aria-hidden={true} />
      <span>{status}</span>
    </span>
  )
}
