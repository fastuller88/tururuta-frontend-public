# Frontend architecture and screen inventory

Vue Router selects operator screens. Vuex and local storage retain session-related state. Feature components compose forms, calendars, seat layouts and ticket views; HTTP clients talk to Tururuta Backend and Socket.IO distributes departure notifications.

## Source map


| Area | Source |
| --- | --- |
| Router | [src/router/index.js:1](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L1) |
| Session actions and shared state | [src/store.js:1](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/store.js#L1) |
| HTTP configuration | [src/app.config.js:36](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/app.config.js#L36); [src/main.js:111](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/main.js#L111) |
| Planning calendar | [src/components/admin/timetable/TimeTable.vue:523](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/timetable/TimeTable.vue#L523) |
| Day-level planning | [src/components/admin/timetable/DayTimeTable.vue:559](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/timetable/DayTimeTable.vue#L559) |
| Reservation orchestration | [src/components/admin/booking/Booking.vue:583](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/admin/booking/Booking.vue#L583) |
| Seat interaction | [src/components/bus_types/Seat.vue:68](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/components/bus_types/Seat.vue#L68) |

## Responsibility boundary

The frontend handles immediate feedback, form assistance, selection display, planning previews and request assembly. The backend controllers process those requests and operate on the stored documents. The workflow guide identifies which checks occur in the browser.

Two HTTP clients coexist: the exported HTTP Axios instance and this.$http on Vue. The store updates the latter's Authorization defaults. Their session behavior needs runtime verification rather than assuming all requests inherit the same configuration.

## Declared routes

64 entries were extracted. Static import traversal finds 107 paths including missing component targets. Router presence does not guarantee an operational screen; method-level invocation and authorization are separate concerns.


| Route | Component | Source |
| --- | --- | --- |
| / | src/components/InfoCompanies.vue | [src/router/index.js:8](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L8) |
| /features | src/components/Features.vue | [src/router/index.js:14](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L14) |
| /about | src/components/we/About.vue | [src/router/index.js:20](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L20) |
| /infocom | src/components/InfoCompanies.vue | [src/router/index.js:25](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L25) |
| /companies | src/components/Companies.vue | [src/router/index.js:30](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L30) |
| /faq | src/components/Faq.vue | [src/router/index.js:41](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L41) |
| /:company/admin/booking/tour/:idTour/track/:idTrack | src/components/admin/booking/Booking.vue | [src/router/index.js:46](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L46) |
| /about-us | src/components/we/AboutUs.vue | [src/router/index.js:51](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L51) |
| /terms | src/components/we/Terms.vue | [src/router/index.js:56](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L56) |
| /search/origen/:lugar_desde/destino/:lugar_destino/fsalida/:fecha_salida/ | src/components/ResultadoBusqueda.vue | [src/router/index.js:61](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L61) |
| /:company/dashboard | src/components/admin/Dashboard.vue | [src/router/index.js:66](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L66) |
| /:company/admin | src/components/admin/dashboard/Dashboard.vue | [src/router/index.js:70](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L70) |
| /:company/admin/routes/new | src/components/admin/CreateRoute.vue | [src/router/index.js:74](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L74) |
| /:company/admin/schedule/search | src/components/admin/schedule/SearchSchedule.vue | [src/router/index.js:78](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L78) |
| /:company/admin/places/new | src/components/admin/places/NewPlace.vue | [src/router/index.js:83](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L83) |
| /:company/admin/places | src/components/admin/places/ListPlaces.vue | [src/router/index.js:88](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L88) |
| /:company/admin/office/new | src/components/admin/office/NewOffice.vue | [src/router/index.js:93](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L93) |
| /:company/admin/routes/list-routes | src/components/admin/route/ListRoutesCompany.vue | [src/router/index.js:97](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L97) |
| /:company/admin/units/list-unit | src/components/admin/units/ListUnits.vue | [src/router/index.js:101](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L101) |
| /:company/admin/drivers/list-driver | src/components/admin/drivers/ListDrivers.vue | [src/router/index.js:105](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L105) |
| /:company/admin/offices/list-office | src/components/admin/office/ListOffices.vue | [src/router/index.js:109](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L109) |
| /:company/admin/template/list-templates | src/components/admin/template/ListTemplates.vue | [src/router/index.js:113](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L113) |
| /:company/admin/template/new-template | src/components/admin/template/NewTemplate.vue | [src/router/index.js:117](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L117) |
| /:company/admin/price/list-prices | src/components/admin/price/ListPrices.vue | [src/router/index.js:122](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L122) |
| /:company/admin/price/new-price | src/components/admin/price/NewPrice.vue | [src/router/index.js:126](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L126) |
| /:company/admin/route/:route | src/components/admin/route/tabs/RouteTab.vue | [src/router/index.js:130](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L130) |
| /:company/admin/route/:route/prices | src/components/admin/route/tabs/PriceTab.vue | [src/router/index.js:134](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L134) |
| /:company/admin/route/:route/price/:id | src/components/admin/route/tabs/ViewPriceTab.vue | [src/router/index.js:138](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L138) |
| /:company/admin/route/:route/prices/new | src/components/admin/route/tabs/NewPriceTab.vue | [src/router/index.js:142](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L142) |
| /:company/admin/timetable/list-timetable | src/components/admin/timetable/ListTimeTables.vue | [src/router/index.js:146](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L146) |
| /:company/admin/timetable/:id/edit | src/components/admin/timetable/TimeTable.vue | [src/router/index.js:150](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L150) |
| /:company/admin/timetable/:id/day/:date | src/components/admin/timetable/DayTimeTable.vue | [src/router/index.js:154](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L154) |
| /:company/admin/tickets | src/components/admin/ticket/ListTickets.vue | [src/router/index.js:158](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L158) |
| /:company/admin/tour/:idTour/ticket/:idTicket/edit | src/components/admin/ticket/EditTicket.vue | [src/router/index.js:162](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L162) |
| /:company/admin/settings/profile | src/components/admin/settings/ProfileSettings.vue | [src/router/index.js:166](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L166) |
| /:company/admin/settings/company | src/components/admin/settings/CompanySettings.vue | [src/router/index.js:170](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L170) |
| /:company/admin/settings/content | src/components/admin/settings/ContentSettings.vue | [src/router/index.js:174](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L174) |
| /:company/admin/settings/payout | src/components/admin/settings/PayoutSettings.vue | [src/router/index.js:178](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L178) |
| /:company/admin/settings/accounting | src/components/admin/settings/AccountingSettings.vue | [src/router/index.js:182](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L182) |
| /:company/admin/users | src/components/admin/users/ListUsers.vue | [src/router/index.js:186](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L186) |
| /timeout | src/components/Timeout.vue | [src/router/index.js:191](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L191) |
| /account/signup | src/components/account/Signup.vue | [src/router/index.js:195](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L195) |
| /account/login | src/components/account/Login.vue | [src/router/index.js:201](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L201) |
| /account/reset-password | src/components/account/ResetPassword.vue | [src/router/index.js:206](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L206) |
| /account/reset | src/components/account/ConfirmReset.vue | [src/router/index.js:211](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L211) |
| /account/invite | src/components/account/ChangePasswordGuest.vue | [src/router/index.js:216](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L216) |
| /:company/admin/shipment/:idTour/:idTrack | src/components/admin/shipment/NewShipment.vue | [src/router/index.js:221](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L221) |
| /:company/admin/shipments | src/components/admin/shipment/ListShipment.vue | [src/router/index.js:225](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L225) |
| * | src/components/NotFound.vue | [src/router/index.js:229](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L229) |
| /doc/ | src/components/doc/MainDoc.vue | [src/router/index.js:236](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L236) |
| /doc/places | src/components/doc/PlaceDoc.vue | [src/router/index.js:242](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L242) |
| /doc/routes | src/components/doc/RouteDoc.vue | [src/router/index.js:247](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L247) |
| /doc/prices | src/components/doc/PriceDoc.vue | [src/router/index.js:252](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L252) |
| /doc/transport | src/components/doc/TransportDoc.vue | [src/router/index.js:257](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L257) |
| /doc/templates | src/components/doc/TemplateDoc.vue | [src/router/index.js:262](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L262) |
| /doc/timetables | src/components/doc/TimeTableDoc.vue | [src/router/index.js:267](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L267) |
| /doc/users | src/components/doc/UserDoc.vue | [src/router/index.js:272](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L272) |
| /doc/ticketshop | src/components/doc/TicketShopDoc.vue | [src/router/index.js:277](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L277) |
| /doc/ticket | src/components/doc/TicketDoc.vue | [src/router/index.js:282](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L282) |
| /doc/tablero | src/components/doc/DashboardDoc.vue | [src/router/index.js:287](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L287) |
| /doc/profile | src/components/doc/ProfileDoc.vue | [src/router/index.js:292](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L292) |
| /doc/company | src/components/doc/CompanyDoc.vue | [src/router/index.js:297](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L297) |
| /doc/payout | src/components/doc/PayoutDoc.vue | [src/router/index.js:302](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L302) |
| /doc/terms | src/components/doc/TermsDoc.vue | [src/router/index.js:307](https://github.com/fastuller88/tururuta-frontend-public/blob/7031b933308096a41cd9f9a25cd6730347cbbd27/src/router/index.js#L307) |

## Incomplete navigation and residual code

The `/about` and `/companies` targets are absent from the reviewed tree. Empty component files and historical search/booking components also coexist with the administrative interface. Review reachability and consumers before removing these files.
