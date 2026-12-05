# Operator workflows and client-side rules

## Configure the operation

Company, place, route, fare, vehicle and driver forms prepare the reusable configuration used by planning. Route configuration contains commercial segments and fares; a vehicle supplies its seat layout. Offices and places have distinct historical representations in the source.

## Plan a timetable

```mermaid
flowchart LR
    Template["Choose departure template"] --> Range["Choose date range"]
    Range --> Preview["Expand proposals in browser"]
    Preview --> API["Submit companyId, timetableId and listShed"]
    API --> Backend["Backend composes route times and persists Tours"]
    Backend --> Calendar["Refresh calendar and daily view"]
```

[src/components/admin/timetable/TimeTable.vue:523](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/timetable/TimeTable.vue#L523) expands each template departure across days and filters past dates unless OPEN_CALENDAR permits them. The day view inserts or edits single departures. A separate old bulk-replacement method is marked unused; do not equate its presence with an active workflow.

The range deletion action filters dates in the browser and sends them to the backend. The single-departure action hides deletion when getTicketsBooked finds paid entries. These are browser checks; the backend deletion handlers are described separately in the shared rule register.

## Select seats and prepare tickets

Seat.vue distinguishes selected, occupied/unpaid, occupied/paid and available display states. Selecting sends a checking reservation, then emits an event to the parent after HTTP success. Failure rolls back the local selection and requests a reload. Booking.vue adds passenger forms and sends the socket notification.

A `MESSAGE` with a seat is filtered using isTrackPartOfPath and added to the visible seats. An empty message triggers an HTTP reload. The logic is segment-specific within a shared departure room.

Evidence: [src/components/bus_types/Seat.vue:68](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/bus_types/Seat.vue#L68); [src/components/admin/booking/Booking.vue:556](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/booking/Booking.vue#L556); [src/components/admin/booking/Booking.vue:770](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/booking/Booking.vue#L770).

## Confirm, find, cancel or change a ticket

The UI assembles passengers, payment data and the selected trip. Backend confirmation assigns ticket information and records payment data. Ticket screens support lookup, cancellation and rebooking. A UI success message is not proof of an external refund or payment-provider charge; these are distinct contracts.

## Record a shipment

The shipment form selects journey context and collects sender, recipient and shipment details. The backend attaches a shipment record and associated payment information. Shipment records have their own sender, recipient and payment context, separate from passenger-seat records.

## Shared rules

Use [the backend rule register](https://github.com/fastuller88/tururuta-backend-public/blob/master/docs/business-rules.md) as the common vocabulary. Relevant entries: BR02 planning; BR03–BR07 seat holds and confirmation; BR08–BR11 cancellation, rebooking and deletion; BR14 shipments; BR15 realtime; BR16 company boundaries.

Read browser calculations and server operations together to follow each workflow across the component boundary.
