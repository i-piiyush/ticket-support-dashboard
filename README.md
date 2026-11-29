# SupportDesk — Support Ticket Dashboard

A minimal, responsive **Support Ticket Management** dashboard built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- **Overview Metrics**: Dynamically tracks Total, Open, In Progress, and Resolved tickets based on confirmed saved statuses.
- **Status Filtering**: Filter tickets by `All`, `Open`, `In Progress`, or `Resolved`, with live matching counts and a clear empty state.
- **Deterministic Mock API** (`src/lib/api.ts`):
  - `fetchTickets`: Simulates an ~800ms async load with skeleton placeholders and graceful error recovery.
  - `updateTicketStatus`: Simulates an ~500ms async save where the **first save attempt deterministically fails** (`"Failed to save status. Please try again."`), preserving the previously saved status and the user's pending selection so they can **Retry** and succeed on the next attempt. This behavior resets on every page reload.
- **Accessible & Responsive**: Semantic HTML, keyboard-accessible controls, visible focus states, status icons paired with text labels, and `role="alert"` / `aria-live` announcements.

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm

### Installation & Development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Available Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Run TypeScript type checking (`tsc -b`) and build for production
- `npm run lint` — Run `oxlint`
- `npm run preview` — Preview the production build locally
