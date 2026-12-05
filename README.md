# Tururuta Frontend

Tururuta Frontend is the workspace for transport company staff: configure the operation, plan dated departures, select seats, prepare tickets and manage shipments.

It combines reusable company configuration with day-to-day planning and sales. The reservation view shows the selected segment of a departure and coordinates seat changes with other users through Socket.IO.

[Ecosystem overview](https://github.com/fastuller88/transport-platform) · [Transport API](https://github.com/fastuller88/tururuta-backend) · [Passenger interface](https://github.com/fastuller88/buscarfly-frontend)

## Main workflows

| Area | Operator workflow |
| --- | --- |
| Company and places | Maintain company details and operational locations |
| Routes and fares | Define itineraries, segments and fare configuration |
| Fleet and drivers | Maintain vehicles, seat layouts and driver information |
| Templates and timetables | Apply reusable departures to date ranges and manage individual journeys |
| Reservations and tickets | Select seats by segment, record passenger details, confirm sales, find or change tickets |
| Shipments | Record sender, recipient and shipment details against a departure |
| Users and settings | Manage staff and operational configuration |

## Component overview

```mermaid
flowchart TB
    Router["Vue Router"] --> Setup["Company, routes, fleet and staff"]
    Router --> Planning["Templates and timetable calendar"]
    Router --> Booking["Seat selection and tickets"]
    Router --> Shipment["Shipments"]
    Store["Vuex session and shared state"] --> Router
    Setup --> HTTP["HTTP clients"]
    Planning --> HTTP
    Booking --> HTTP
    Shipment --> HTTP
    HTTP --> API["Tururuta Backend"]
    Booking <-->|"Room keyed by idTour"| Socket["Tururuta Socket.IO service"]
```

## Documentation

- [Frontend architecture and screen inventory](docs/architecture.md)
- [Operator workflows and responsibilities](docs/operator-workflows.md)
- [HTTP calls and backend mapping](docs/api-consumption.md)
- [Frontend verification scenarios](docs/verification-plan.md)
- [Authoritative domain-rule register](https://github.com/fastuller88/tururuta-backend/blob/docs/domain-documentation/docs/business-rules.md)

## Technology

Vue 2, Vue Router, Vuex, Axios, Vuetify and Element UI; Socket.IO Client for notifications and a calendar component for departure planning. The build is based on the historical Webpack toolchain in `package.json`.

## Existing build commands

The repository declares `npm run dev`, `npm run build` and `npm run lint`. These commands are preserved as source information, not as a verified setup procedure. A compatible dependency environment and isolated API configuration must be established before a demo. Screenshots will use synthetic data.

## Documentation baseline

Source revision: `635bca73a6f15b7252f439b9792ba2b1bb654dec`. Routes and imports establish static reachability, not proof that every screen or method runs. The documents identify both operator behavior and rules that require authoritative backend validation.
