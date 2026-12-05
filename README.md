<p align="center">
  <img src="docs/assets/tururuta-logo.svg" width="300" alt="Tururuta" />
</p>

# Tururuta Frontend

Tururuta Frontend is the workspace for transport company staff: configure the operation, plan dated departures, select seats, prepare tickets and manage shipments.

It combines reusable company configuration with day-to-day planning and sales. The reservation view shows the selected segment of a departure and coordinates seat changes with other users through Socket.IO.

[User manual](docs/user-manual.md) · [Screen gallery](docs/screen-gallery.md) · [Ecosystem overview](https://github.com/fastuller88/transport-platform) · [Transport API](https://github.com/fastuller88/tururuta-backend-public) · [Passenger interface](https://github.com/fastuller88/buscarfly-frontend-public)

## Start with the user manual

The application includes an extensive Spanish user manual with original interface screenshots. The [English reading guide](docs/user-manual.md) introduces all 15 chapters and links to the original documentation. It explains the operator's workflow before the technical documents trace that workflow through the code.

## Inside the operations workspace

Original screenshots from the embedded manual; interface labels remain in Spanish.

### Find a departure

![Ticket office: departure search, terminals, time filters and availability](static/img/doc/ticketshop/tururuta_ticketshop1.png)

Choose origin, destination and travel date, then compare departures and available seats. [Manual: ticket office](docs/user-manual.md#ticket-office-and-tickets).

### Select seats and enter passenger details

![Seat selection and passenger form for a scheduled departure](static/img/doc/ticketshop/tururuta_ticketshop2.png)

The operator selects seats for the journey segment and records passenger details. Other clients viewing the same departure receive seat-selection notifications through Socket.IO. The screenshot shows the interface; the [event contract](https://github.com/fastuller88/tururuta-backend-public/blob/master/docs/realtime.md) explains the real-time behavior.

### Build the transport operation

| Routes and segments | Calendar planning |
| --- | --- |
| ![Route list with stops and segments](static/img/doc/rutas/tururuta_ruta.png) | ![Apply a departure template to selected calendar dates](static/img/doc/recorridos/tururuta_recorridos_nuevo3.png) |
| Define the itinerary that fares and bookings refer to. | Apply reusable departure templates to selected dates. |

[Explore the annotated screen gallery →](docs/screen-gallery.md)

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

- [User manual: start here](docs/user-manual.md)
- [Original interface gallery](docs/screen-gallery.md)
- [Frontend architecture and screen inventory](docs/architecture.md)
- [Operator workflows and responsibilities](docs/operator-workflows.md)
- [HTTP calls and backend mapping](docs/api-consumption.md)
- [Frontend walkthrough guide](docs/verification-plan.md)
- [Authoritative domain-rule register](https://github.com/fastuller88/tururuta-backend-public/blob/master/docs/business-rules.md)

## Technology

Vue 2, Vue Router, Vuex, Axios, Vuetify and Element UI; Socket.IO Client for notifications and a calendar component for departure planning. The build is based on the historical Webpack toolchain in `package.json`.

## Existing build commands

The repository declares `npm run dev`, `npm run build` and `npm run lint`. These commands are preserved as source information, not as a verified setup procedure. A compatible dependency environment and isolated API configuration must be established before a demo. The README reuses existing screenshots from the user manual; no application execution was needed to produce this gallery.

## Documentation baseline

Source revision: `7031b933308096a41cd9f9a25cd6730347cbbd27`. Routes and imports establish static reachability, not proof that every screen or method runs. The documents identify both operator behavior and rules that require authoritative backend validation.

## Configuration

See the [configuration reference](docs/configuration.md) before preparing an isolated demonstration.

## License

Project-authored code and documentation are available under the [ISC License](LICENSE). Third-party dependencies and assets retain their respective licenses and notices; the project license does not relicense them.
