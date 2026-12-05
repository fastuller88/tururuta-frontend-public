# Functional walkthrough guide

[README](../README.md)

These are reading and demonstration scenarios, not executed tests or a specification of future behavior. Follow the source references and observe the response branches in an isolated environment with example data.

| Journey | What to follow |
| --- | --- |
| Configuration | Company, places, routes, fares, vehicle layouts and users |
| Planning | Browser date expansion, submitted departures and the resulting calendar |
| Seat selection | Selected segment, hold request, passenger row and room notification |
| Release and expiry | Cleanup requests, stored booking tracks and refreshed seat display |
| Sale | Passenger context, confirmation response and recorded ticket/payment information |
| Ticket management | Lookup, cancellation and rebooking paths |
| Shipments | Sender, recipient, departure and payment context |
| Shared views | Two views of one departure and their segment-specific display updates |

Use the operator manual for the intended experience and the API/model documents for implementation details. Record actual outcomes separately from the source-defined sequence. No runtime validation results are asserted by this documentation.
