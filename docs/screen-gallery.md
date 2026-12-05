# Original interface gallery

[Back to README](../README.md) · [Read the user manual first](user-manual.md)

These are existing screenshots shipped with the Spanish user manual. They retain the original interface and example content; they are not newly generated screens or captures from a running deployment. Captions explain the workflow in English.

## Routes and segments

![Routes and segments](../static/img/doc/rutas/tururuta_ruta.png)

The route list connects an itinerary to its stops and saleable segments. The example shows Cuenca, Riobamba and Quito.

[Original manual chapter](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/RouteDoc.vue) · [Original image](../static/img/doc/rutas/tururuta_ruta.png)

## Planning recurring departures

![Planning recurring departures](../static/img/doc/recorridos/tururuta_recorridos_nuevo3.png)

Select a calendar range and apply a departure template. This connects reusable departure settings to dated operational journeys.

[Original manual chapter](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/TimeTableDoc.vue) · [Original image](../static/img/doc/recorridos/tururuta_recorridos_nuevo3.png)

## Finding a departure

![Finding a departure](../static/img/doc/ticketshop/tururuta_ticketshop1.png)

Search by origin, destination and date. Terminal and time filters narrow the available departures; each result presents the fare and seat availability.

[Original manual chapter](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/TicketShopDoc.vue) · [Original image](../static/img/doc/ticketshop/tururuta_ticketshop1.png)

## Seats and passengers

![Seats and passengers](../static/img/doc/ticketshop/tururuta_ticketshop2.png)

Select seats on the vehicle layout, enter passenger details and review the journey summary before continuing. The manual uses a John Doe example.

[Original manual chapter](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/doc/TicketShopDoc.vue) · [Original image](../static/img/doc/ticketshop/tururuta_ticketshop2.png)

## Visual asset provenance

The README wordmark is a standalone SVG export of the paths already present in [`static/img/icons/tururuta.vue`](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/static/img/icons/tururuta.vue), the component imported by the manual menu. Its original `#5468FF` menu color is retained. The application component and the original images are unchanged; only documentation assets and Markdown are added or edited.
