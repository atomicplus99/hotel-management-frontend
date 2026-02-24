# Hostal Manager — Front-end MVP

A front-end MVP for managing daily operations at a small hostal (budget hotel). Built for the Spanish-speaking hospitality market, the system covers the full guest lifecycle — from room assignment and check-in, through payment collection, to check-out — alongside shift-based cash control for front-desk staff.

The project is currently in active development. This first iteration is a front-end MVP with no backend yet — all data is seeded in memory and resets on page refresh. The architecture is designed to scale: swapping in a real API requires changing only the repository layer, with zero impact on business logic or UI.

---

## Purpose

Small hostals in Latin America commonly operate with paper ledgers or basic spreadsheets. This system replaces that workflow with a purpose-built UI that gives front-desk staff:

- A live visual overview of every room and its current status
- A structured check-in form that records the guest, the stay, and the initial payment in one action
- A payment ledger per stay, with support for partial payments across multiple methods
- Shift management that tracks all cash collected per work period and reconciles the expected vs. actual amount at closing time

---

## Features

### Rooms grid
Every room is displayed as a color-coded card. The display status is derived at runtime from the room's operational state and whether an active stay exists:

| Color | Status | Meaning |
|---|---|---|
| Green | Libre | Room is operational and has no active stay |
| Blue | Ocupado | Room has an active stay within its estimated checkout time |
| Orange | Vencido | Room has an active stay that has passed its estimated checkout |
| Purple | Limpieza | Room is set to cleaning mode by staff |
| Gray | Bloqueado | Room is blocked and cannot be assigned |

### Check-in
Clicking a free or cleaning room opens a check-in form. In a single action it:
- Records the guest (name, document, phone). If the document matches an existing guest, the record is reused — no duplicates.
- Creates a stay linked to the room, the guest, and the current open shift.
- Optionally registers an initial payment (amount + method: cash, card, or bank transfer).

### Stay detail & payments
Clicking an occupied or overdue room shows the full stay record: guest details, check-in time, estimated checkout, and a payment ledger showing total amount, amount paid, and remaining balance. Additional payments can be registered at any time. Each payment is linked to the stay and the current shift.

### Check-out
From the stay detail panel, staff can check out the guest in one click. The stay is marked as `checked_out` with the actual checkout timestamp recorded.

### Shift management
Each work shift tracks all check-ins and payments made during that period. When closing a shift, the staff member enters the physical cash count. The system calculates:
- **Expected amount** — sum of all payments registered during the shift
- **Actual amount** — cash physically counted by the staff member
- **Difference** — surfaced immediately so discrepancies are visible

A full history of closed shifts is shown with opening/closing times and the reconciliation figures.

### UX
- Animated room cards (hover lift, tap scale) via Framer Motion
- Modals animate in and out with a fade + scale transition
- Toast notifications confirm every user action (check-in, check-out, payment, shift open/close)

---

## Tech stack

| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript |
| Build tool | Vite 7 + `@vitejs/plugin-react-swc` |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| UI primitives | shadcn/ui (Button, Input, Label, Badge, Separator) |
| Animations | Framer Motion |
| Notifications | Sonner |

---

## Architecture

The codebase follows a **Layered Modular Monolith** pattern. Each business domain is a self-contained module. Within every module, a strict one-way dependency rule is enforced:

```
types → domain → repositories → services → context → components / pages
```

No layer may import from a layer above it. This makes each layer independently testable and keeps business logic free of UI concerns.

### Module structure

```
src/modules/<domain>/
  types/                        Pure TypeScript interfaces. No logic.
  domain/                       Pure functions encoding business rules.
  repositories/
    <entity>.repository.ts      Interface (the contract a backend must satisfy).
    <entity>.repository.mock.ts In-memory implementation used today.
  services/                     Stateless pure functions. Receive data, return data.
  components/                   React UI components (rooms module only).
  pages/                        Page-level components.
```

### The repository swap pattern

Every data access goes through a typed repository interface. Today the mock implementations return hard-coded seed data. When a real API is ready, only the `*.repository.mock.ts` files are replaced — the interfaces, services, context, and UI remain untouched.

### State management

There is no external state library. A single `AppContext` holds all application state via React `useState`. Services are pure functions: they receive current state as arguments and return new values. The context calls `setState` with those return values. This keeps side effects at the boundary and business logic pure.

---

## Domain model

```
Customer        — Guest record (name, document, phone)
Room            — Physical room (number, type, operational status)
Stay            — A guest's occupancy of a room (check-in → check-out)
StayPayment     — A payment against a stay (amount, method, date)
Shift           — A work period with cash reconciliation at close
```

Relationships:
- A **Stay** belongs to one Room, one Customer, and one Shift.
- A **StayPayment** belongs to one Stay and one Shift.
- A **Shift** aggregates all StayPayments made during its period for reconciliation.

---

## Running locally

```bash
npm install
npm run dev        # starts dev server at http://localhost:5173
npm run build      # type-checks and produces a production build
```

---

## Project structure

```
src/
  App.tsx                    Root component — wires provider, view switcher, toaster
  context/AppContext.tsx     Single source of state; delegates logic to services
  layout/AppLayout.tsx       Sticky header with navigation and shift status badge
  lib/utils.ts               cn() utility (clsx + tailwind-merge)
  components/ui/             shadcn/ui primitives
  modules/
    rooms/
      types/room.ts
      domain/room.helpers.ts          getRoomDisplayStatus() — pure display logic
      repositories/
      components/RoomCard.tsx
      components/CheckInModal.tsx
      components/StayDetailModal.tsx
      pages/RoomsPage.tsx
    customers/
      types/customer.ts
      repositories/
      services/customer.service.ts    findOrCreate() — deduplicates by document
    stays/
      types/stay.ts
      repositories/
      services/stay.service.ts        buildStay(), checkOut()
    shifts/
      types/shift.ts
      repositories/
      services/shift.service.ts       buildShift(), closeShift() with reconciliation
      pages/ShiftsPage.tsx
    stay_payments/
      types/stay_payment.ts
      repositories/
      services/stay_payment.service.ts  buildPayment()
    shared/ui/Modal.tsx               Animated modal wrapper (Framer Motion)
```

---

## Roadmap

This project is actively in development. The MVP establishes the core workflow and architecture — future iterations will layer on backend integration, auth, and additional operational features.

- REST API integration (replace mock repositories)
- Authentication and multi-tenant support (company isolation)
- Room operational status management from the UI
- Guest search and profile lookup
- Per-method cash reconciliation at shift close
- Client-side routing (React Router or TanStack Router)
