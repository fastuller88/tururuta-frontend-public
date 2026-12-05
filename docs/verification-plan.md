# Frontend verification plan

These scenarios are planned checks, not results of an executed suite.

| Area | Scenario | Expected contract to agree |
| --- | --- | --- |
| Planning | Apply a template over a date range and a day boundary | Preview and persisted departure times agree with the selected timezone |
| Planning | Retry a save or submit overlapping date ranges | UI reflects the backend duplicate policy without misleading success |
| Deletion | Another client sells a ticket after the day view loads | Server rejects protected deletion and UI refreshes instead of assuming its local copy is current |
| Selection | Two clients select the same seat on overlapping segments | One valid outcome per inventory unit; losing client recovers cleanly |
| Segment display | Two clients view adjacent and overlapping segments | Display matches the shared domain definition |
| Expiry | Hold expires while passenger details are being entered | UI reconciles with server and does not confirm an expired hold |
| Realtime | Disconnect, reconnect, miss or receive an event twice | View converges without duplicating seat entries or losing valid own selections |
| Session | Refresh browser and issue calls through each HTTP client | Protected requests use the expected session and handle access errors consistently |
| Ticket | Cancel or rebook with an API error | UI keeps a truthful ticket state and does not imply an unconfirmed refund |
| Navigation | Open each declared route | Missing components and inaccessible routes are classified explicitly |

Begin with component-level tests and controlled API doubles. Add isolated integration tests for the critical planning/reservation flows using two browser clients. Use synthetic data and keep real services out of the fixtures.
