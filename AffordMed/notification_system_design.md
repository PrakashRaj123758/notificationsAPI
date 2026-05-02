# Notification System Design

## Overview

This document outlines the architecture and design of the AffordMed Notification System — a full-stack application for creating, managing, and displaying user notifications with integrated structured logging.

---

## Architecture

```
┌──────────────────────────────────────────────────────────┐
│                  notification_app_fe                      │
│  React + Vite (JavaScript)                                │
│                                                           │
│  ┌─────────┐  ┌───────────┐  ┌──────┐  ┌─────────────┐  │
│  │  pages/ │  │components/│  │hooks/│  │    state/   │  │
│  └────┬────┘  └─────┬─────┘  └──┬───┘  └──────┬──────┘  │
│       │             │           │              │          │
│       └─────────────┴───────────┴──────────────┘          │
│                         │                                  │
│                    ┌────▼────┐                             │
│                    │   api/  │ ← HTTP calls to BE          │
│                    └────┬────┘                             │
│                         │                                  │
│                 ┌───────▼────────┐                         │
│                 │  middleware/   │ ← Logging Middleware     │
│                 │  logger.js     │                         │
│                 └───────┬────────┘                         │
└─────────────────────────┼────────────────────────────────┘
                           │ POST /evaluation-service/logs
                  ┌────────▼────────┐
                  │  AffordMed      │
                  │  Evaluation API │
                  │  (20.207.122.201)│
                  └─────────────────┘
                           │
┌──────────────────────────┼────────────────────────────────┐
│                  notification_app_be                       │
│  Node.js + Express                                         │
│                                                            │
│  ┌──────────┐  ┌─────────┐  ┌────────────┐  ┌────────┐   │
│  │  config/ │  │  auth/  │  │ middleware/ │  │ utils/ │   │
│  └──────────┘  └─────────┘  └────────────┘  └────────┘   │
└───────────────────────────────────────────────────────────┘
```

---

## Components

### Frontend (`notification_app_fe`)

| Package | Purpose |
|---------|---------|
| `api/` | Axios/fetch wrappers for backend REST calls |
| `components/` | Reusable UI components (NotificationCard, Header, Badge) |
| `hooks/` | Custom React hooks (useNotifications, useLogger) |
| `pages/` | Route-level page components (HomePage, NotificationsPage) |
| `state/` | Global state store using React Context + useReducer |
| `style/` | CSS variables, global styles, theme definitions |
| `middleware/` | Frontend logging middleware (calls AffordMed Log API) |

### Backend (`notification_app_be`)

| Package | Purpose |
|---------|---------|
| `config/` | Environment config, constants |
| `auth/` | Token management, authorization helpers |
| `middleware/` | Express middleware (logging, error handling) |
| `utils/` | Shared utility functions |

### Logging Middleware (`logging_middleware`)

Standalone reusable module that sends structured logs to the AffordMed evaluation API.

---

## Logging Strategy

Every significant user action or system event triggers a log entry:

| Event | Stack | Level | Package |
|-------|-------|-------|---------|
| App loaded | frontend | info | page |
| Notification fetched | frontend | info | api |
| Notification dismissed | frontend | info | component |
| API error | frontend | error | api |
| State updated | frontend | debug | state |
| Hook mounted | frontend | debug | hook |
| Style applied | frontend | debug | style |

### Log API

```
POST http://20.207.122.201/evaluation-service/logs
Authorization: Bearer <token>
Content-Type: application/json

{
  "stack": "frontend",
  "level": "info",
  "package": "component",
  "message": "User dismissed notification #3"
}
```

---

## Data Model

### Notification

```js
{
  id: String,          // UUID
  title: String,       // Short title
  message: String,     // Full message
  type: Enum,          // "info" | "success" | "warning" | "error"
  read: Boolean,       // Read status
  timestamp: Date,     // Creation time
  category: String,    // e.g. "system", "alert", "update"
}
```

---

## UI Flow

1. User opens the app → notifications load from store
2. Unread count shown in header badge
3. User can filter by type/category
4. Clicking a notification marks it read (logs `info` event)
5. Dismissing removes it from list (logs `info` event)
6. "Mark all read" button (logs `info` event)

---

## Technology Stack

| Layer | Technology |
|-------|-----------|
| Frontend Framework | React 18 + Vite |
| Language | JavaScript (ES2022) |
| Styling | Vanilla CSS (CSS Custom Properties) |
| State Management | React Context + useReducer |
| HTTP Client | Fetch API |
| Backend | Node.js + Express |
| Logging | Custom middleware → AffordMed Evaluation API |

---

## Responsive Design

- **Mobile** (< 768px): Single column, bottom notification drawer
- **Tablet** (768px–1024px): Two-column layout
- **Desktop** (> 1024px): Full sidebar + notification panel

---

*Document authored for AffordMed Technologies evaluation — Frontend Track*
