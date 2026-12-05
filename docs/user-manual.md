# User manual — reading guide

[Back to README](../README.md) · [Screen gallery](screen-gallery.md) · [Technical workflows](operator-workflows.md)

## The original manual comes first

Tururuta already includes a substantial user manual in its frontend. This English guide makes that documentation discoverable from GitHub and explains how its chapters fit together. It is a reading guide, not a complete translation or a replacement for the Spanish original.

The original pages are Vue components in `src/components/doc/`, with screenshots in `static/img/doc/`. Source links below open the original chapter code on GitHub; `/doc/...` entries identify application routes, not a hosted manual. The historical manual describes the intended operator experience. The technical documents separately record what the reviewed implementation does.

## Chapter index

| Chapter | In-application route | Original manual |
| --- | --- | --- |
| Getting started | `/doc/` | [MainDoc.vue](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/MainDoc.vue) |
| Places | `/doc/places` | [PlaceDoc.vue](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/PlaceDoc.vue) |
| Routes | `/doc/routes` | [RouteDoc.vue](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/RouteDoc.vue) |
| Fares | `/doc/prices` | [PriceDoc.vue](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/PriceDoc.vue) |
| Vehicles | `/doc/transport` | [TransportDoc.vue](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/TransportDoc.vue) |
| Departure templates | `/doc/templates` | [TemplateDoc.vue](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/TemplateDoc.vue) |
| Timetables | `/doc/timetables` | [TimeTableDoc.vue](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/TimeTableDoc.vue) |
| Staff and roles | `/doc/users` | [UserDoc.vue](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/UserDoc.vue) |
| Ticket office | `/doc/ticketshop` | [TicketShopDoc.vue](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/TicketShopDoc.vue) |
| Ticket lookup | `/doc/ticket` | [TicketDoc.vue](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/TicketDoc.vue) |
| Dashboard | `/doc/tablero` | [DashboardDoc.vue](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/DashboardDoc.vue) |
| Public profile | `/doc/profile` | [ProfileDoc.vue](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/ProfileDoc.vue) |
| Company details | `/doc/company` | [CompanyDoc.vue](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/CompanyDoc.vue) |
| Payment settings | `/doc/payout` | [PayoutDoc.vue](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/PayoutDoc.vue) |
| Service terms | `/doc/terms` | [TermsDoc.vue](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/TermsDoc.vue) |

## Configure the operation

**Getting started.** Follow the onboarding sequence: create places, define a route and fares, then plan departures. Company settings supply the public identity and ticket details. [Original chapter](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/MainDoc.vue).

**Places.** Maintain offices, terminals and boarding or arrival points. Search for a location and position it on the map before using it in a route. [Original chapter](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/PlaceDoc.vue).

**Routes.** Build an ordered chain of stops and travel durations. A route may include intermediate locations while only selected segments are offered for sale. [Original chapter](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/RouteDoc.vue).

**Fares.** Create named fare groups for a route. Configure passenger categories and which segments are offered through the ticket office, internet or external sellers. [Original chapter](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/PriceDoc.vue).

**Vehicles.** Define transport units and seat layouts. The manual describes temporary vehicle configuration when the final vehicle is not yet assigned. [Original chapter](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/TransportDoc.vue).

**Departure templates.** Group recurring departure times with routes and fare groups. Reuse the group when planning repeated services. [Original chapter](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/TemplateDoc.vue).

## Plan and operate departures

**Timetables.** Create a named planning period and use its calendar to apply templates or add individual departures. Review dates, route, fare group and vehicle assignment. [Original chapter](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/TimeTableDoc.vue).

**Staff and roles.** The manual distinguishes administrator, agent and external seller workflows. These descriptions express operator intent; actual server authorization must be checked separately. [Original chapter](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/UserDoc.vue).

**Dashboard.** Access upcoming departures, reservations, ticket lists and sales information. The manual describes different navigation options for administrators and agents. [Original chapter](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/DashboardDoc.vue).

## Ticket office and tickets

**Ticket office.** Search departures, select seats, enter passenger details, review the sale and print tickets. The manual describes the screen sequence and its numbered controls. [Original chapter](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/TicketShopDoc.vue).

**Ticket lookup.** Find tickets, print passenger lists, reprint tickets and open cancellation or modification actions. [Original chapter](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/TicketDoc.vue).

The key distinction is between a physical vehicle, a dated departure and the segment being sold. A seat can be available for one segment and unavailable for an overlapping segment. Socket.IO communicates selection changes to clients in the same departure room; the API and stored reservation records must be read to understand persistence and conflict handling.

## Company settings

**Public profile.** Set public company information and branding, and control company visibility for online ticket sales. [Original chapter](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/ProfileDoc.vue).

**Company details.** Maintain legal company information and passenger support contact details. [Original chapter](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/CompanyDoc.vue).

**Payment settings.** Configure company payout information. The manual describes the settings interface; this is not evidence of a completed external payment integration. [Original chapter](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/PayoutDoc.vue).

**Service terms.** Write the passenger-facing transport conditions, including boarding requirements and permitted items. [Original chapter](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/TermsDoc.vue).

## From the manual to implementation

| Question | Next document |
| --- | --- |
| What can the operator do? | Original chapters above and [screen gallery](screen-gallery.md) |
| Which screens implement the journey? | [Architecture and screen inventory](architecture.md) |
| What happens across screens and requests? | [Operator workflows](operator-workflows.md) |
| Which backend endpoints are called? | [API consumption](api-consumption.md) |
| Where are the shared business concepts described? | [Business-rule register](https://github.com/fastuller88/tururuta-backend-public/blob/master/docs/business-rules.md) |

Manual descriptions are evidence of product intent, not proof that permissions, financial actions or concurrent reservations are enforced correctly. Keep the original description and implementation findings distinct when planning tests and modernization.
