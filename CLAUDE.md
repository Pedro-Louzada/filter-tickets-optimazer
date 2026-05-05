# Desk Filter Optimizer — Chrome Extension

Chrome MV3 extension that injects filter chips ("Por contato", "Por palavra chave") into the Blip Desk ticket list UI, allowing attendants to search tickets by contact name or message keyword.

## File Structure

```
manifest.json   — MV3 manifest (host_permissions, content_scripts)
background.js   — Service worker: all Blip API calls via OnMessageModule class
content.js      — Injected script: DOM manipulation, filter UI, history caching
```

## Architecture

### background.js
- Single `OnMessageModule` class instance (`onMessageService`) created outside the listener — avoids re-instantiation on every message.
- `chrome.runtime.onMessage` listener returns `true` to keep the async channel open.
- Message types handled:
  - `fetchTicketsByAgent` — fetches open tickets filtered by `agentIdentity`
  - `fetchContactsHistory` — fetches message log for each ticket (`/tickets/{id}/messages`)
  - `fetchClosedTicketHistoryByAgent` — paginates through closed ticket history (300/page)
- Agent email normalization: strips quotes, replaces `@` with `%40`, appends `@blip.ai`

### content.js
Wrapped in an IIFE. Key state variables:
- `contactsIndex` — `[{ element, userName }]` built from `.chat-list-item` DOM nodes
- `activeTickets` — `[{ id, sequentialId, statusDate }]` from API
- `ticketsHistoryPayload` — `[{ id, sequentialId, statusDate, log, element }]` in-memory cache
- `historyBuildInProgress` — mutex flag to prevent concurrent `buildContactsHistory` calls

Key flow:
1. `waitForElement('#ticket-filters-area')` → `init()` + `startObserver()`
2. `init()` injects chips and starts two observers (chat list page + contact page)
3. Chips trigger `createSearchBar(label)` → shows `bds-input` and calls `updateTicketStorage()` for keyword filter
4. `buildContactsHistory()` fetches tickets, caches uncached ones via `fetchContactsHistory()`
5. `hideContacts()` filters `.chat-list-item` visibility by name (contact filter) or message content (keyword filter)

### Caching Strategy
- In-memory: `ticketsHistoryPayload` (includes `element` DOM ref, not serializable)
- Persistent: `localStorage.activeTicketsHistory` — serialized **without** `element` to avoid silent JSON corruption
- Dirty ticket detection: compares `statusDate` from API vs storage to detect new messages

### MutationObserver debounce timers
- `rebuildIndexTimeout`: 100ms — DOM-only read, cheap
- `rebuildHistoryTimeout`: 3000ms — triggers API calls, expensive

## Blip API

- Base URL: `https://sustentacao-digitalbot-pgfht.http.msging.net`
- Auth: `Authorization: Key dHJhbnNib3Jkb2Jhc2Vlc3RydXR1cmFkbzpZOGdzdlNPU1FjYTMwZkZMYTBnbQ==`
- Endpoint: `POST /commands`
- Get open tickets: `uri: "/tickets?$filter=status%20eq%20'open'"`
- Get ticket messages: `uri: "/tickets/{id}/messages?getFromOwnerIfTunnel=true"`
- Closed ticket history: `uri: "/tickets/history/metadata?$filter=storageDate ge datetimeoffset'...'"` (paginated, 300/page)

## DOM Selectors & IDs

| Constant | Value | Purpose |
|---|---|---|
| `TARGET_SELECTOR` | `#ticket-filters-area` | Anchor to inject chips |
| `SEARCH_BAR_ID` | `ext-search-bar` | Dynamic search input wrapper |
| `EXT_CONTACT_FILTER` | `ext-contact-filter` | Contact filter chip root |
| `EXT_KEY_WORD_FILTER` | `ext-key-words-filter` | Keyword filter chip root |
| `EXT_KEY_WORD_FILTER_CONTACT_PAGE` | `ext-key-words-filter-contact-page` | Keyword field on contact page |
| `STORAGE_ATENDANT_EMAIL_FIELD` | `ajs_user_id` | localStorage key for attendant email |

- Chat list items: `.chat-list-item`
- Chat container: `.pa2`
- Contact filter component: `.FHa+FDyQmIR2tTXcmYl85Q==` (obfuscated Blip class)
- Existing contact filter: `.uHOqsXxAW8zuApBK1EBLAg==`
- `aria-label` format on tickets: `"Ticket {sequentialId} - {userName}"`

## UI Components

Uses Blip Design System web components: `bds-chip-clickable`, `bds-input`, `bds-autocomplete`, `bds-select-option`, `bds-icon`. Event for input changes: `bdsChange` (detail.value).

## Known Patterns & Constraints

- React re-renders the Blip Desk DOM on navigation — chips and observers must be re-injected. `init()` resets `chatObserverInitialized = false` when chips are gone.
- `buildContactsHistory` uses `historyBuildInProgress` mutex to avoid API race conditions on rapid DOM mutations.
- `fetchContactsHistory` only fetches `text/plain` messages without `#stateName` metadata (filters out bot state transitions).
- `packHistoryInCache`: updates existing entries by `id` (no duplicates), links DOM `element` by `sequentialId` from `aria-label`.
- `activeTicketsHandler`: only pushes tickets not already in `activeTickets` (dedup by `id`).
