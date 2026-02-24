# Architecture Decision — Hostal UI

## What was implemented

A **Layered Modular Monolith** with a strict dependency rule applied per feature module.

The dependency direction is:

```
types → domain → repositories → services → context → components / pages
```

No layer may import from a layer to its right. Components do not call services directly. Services do not know React exists.

---

## Why this architecture

### 1. The original code had a God object

`AppContext.tsx` was doing everything at once: defining mock data constants, date utility functions, domain logic (`getRoomDisplayStatus`), all business operations (`checkIn`, `checkOut`, `openShift`, etc.), and the React context wiring — 285 lines in a single file.

A God object is dangerous because every change touches a shared, high-risk file. It makes it impossible to test individual pieces in isolation, and it grows without a natural stopping point.

The layered approach gives each concern a place it belongs. `AppContext` is now a thin orchestrator: it holds React state and delegates every operation to the appropriate service.

### 2. The project will need a real backend

This is an MVP with no backend. All data lives in memory and resets on page refresh. That backend will be built.

The **repository pattern** was chosen specifically for this transition. Each module defines a `*.repository.ts` interface (the contract) and a `*.repository.mock.ts` implementation (in-memory data for today). When the backend is ready, only the mock files are replaced with real API clients. Services, context, and all UI components are untouched.

```
Before (mock):  AppContext → MockRoomRepository.getInitialData()
After (real):   AppContext → ApiRoomRepository.getAll()  ← only this file changes
```

### 3. Business logic needed to be testable

The original `checkIn`, `checkOut`, `closeShift`, and `getRoomDisplayStatus` functions were methods inside a React component function. They could not be unit-tested without rendering a component tree and mocking context.

Services are now **stateless pure functions**: they receive current data as arguments and return new data. No React, no side effects, no setup required to test them.

```ts
// Easy to test — no React, no mocks needed
closeShift(shift, actualAmount, payments) → Shift
buildStay(params) → Stay
getRoomDisplayStatus(room, stays) → RoomDisplayStatus
```

### 4. The dependency inversion was broken

The original `repositories/index.ts` imported from `services/rooms.service.ts`. That is backwards: services depend on repositories, not the other way around. A repository is a data source; a service is business logic built on top of that data source. Inverting this makes the architecture incoherent and impossible to reason about.

The refactor corrects the direction: services may use repository data (passed as arguments), and repositories never import from services.

### 5. Domain logic belonged in the domain layer

`getRoomDisplayStatus` is a pure business rule: given a room and a list of stays, compute the display status. It had no reason to live in `AppContext`. Moving it to `rooms/domain/room.helpers.ts` makes it reusable, independently testable, and located where a developer would expect to find business rules.

---

## What was deliberately not implemented

This is not full **Clean Architecture** (no use-case/interactor layer) and not **DDD** (no aggregates, no domain events, no bounded context formalism). Those patterns add real complexity and are appropriate for large teams and complex domains.

The goal here was the minimum structure needed to:

- Survive the addition of a real backend without rewriting the UI
- Keep business logic testable and separate from React
- Give each file a single, clear responsibility
- Not over-engineer a two-developer MVP

---

## Swap rule (how to connect a real backend)

When a real API is available, for each module:

1. Create `<entity>.repository.api.ts` implementing the same interface as the mock
2. Replace the mock import in `AppContext.tsx` with the API implementation
3. Change `getInitialData()` calls to async API calls (and handle loading state)

Services, domain functions, and all UI files remain unchanged.
