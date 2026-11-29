import { LayoutDashboard } from 'lucide-react'

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-black/8 bg-white/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-3.5 sm:px-6">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0071e3] text-white shadow-xs">
          <LayoutDashboard className="h-4.5 w-4.5" aria-hidden={true} />
        </div>
        <div>
          <h1 className="text-[15px] font-semibold tracking-[-0.015em] text-[#1d1d1f]">
            SupportDesk
          </h1>
          <p className="text-xs text-[#6e6e73]">Support Ticket Management</p>
        </div>
      </div>
    </header>
  )
}
