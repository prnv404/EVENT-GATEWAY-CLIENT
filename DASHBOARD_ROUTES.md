# Dashboard Routes & Navigation Flow

## Route Structure

```
/dashboard
├── / (Overview)
│   ├── Stats Cards (Total Events, Success, Failed, Active Connections)
│   ├── Quick Actions (Create App, New Connection, Settings)
│   └── Recent Activity Feed
│
├── /apps
│   ├── / (Apps List)
│   │   └── Grid of app cards with stats
│   │
│   ├── /new (Create New App)
│   │   └── Form: name, description
│   │
│   └── /[id] (App Detail)
│       ├── App Stats Overview
│       └── Tabs:
│           ├── Connections Tab → Shows ConnectionsList
│           ├── Sources Tab → Shows SourcesList  
│           └── Destinations Tab → Shows DestinationsList
│
├── /connections
│   └── /[id] (Connection Detail)
│       ├── Connection Stats
│       ├── Source & Destination Info
│       └── Rules Configuration (5 Tabs):
│           ├── Retry Rules
│           ├── DLQ Rules
│           ├── Transform Rules
│           ├── Filter Rules
│           └── Rate Limit Rules
│
└── /settings (Future)
```

## Data Flow

```
┌─────────────────────────────────────────────────────────────┐
│                          USER                               │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                     CREATE APP                              │
│  - Name: "E-commerce Platform"                              │
│  - Description: "Handle order events..."                    │
└──────────────────────┬──────────────────────────────────────┘
                       │
        ┌──────────────┴──────────────┐
        ▼                             ▼
┌──────────────────┐          ┌──────────────────┐
│  CREATE SOURCE   │          │ CREATE DESTINATION│
│                  │          │                   │
│  Type: WEBHOOK   │          │  Type: HTTP       │
│  Name: "Orders"  │          │  URL: https://... │
│  URL: auto-gen   │          │  Auth: Bearer     │
└────────┬─────────┘          └────────┬──────────┘
         │                             │
         └────────────┬────────────────┘
                      ▼
         ┌────────────────────────┐
         │   CREATE CONNECTION     │
         │                         │
         │  Source → Destination   │
         │  Name: "Orders → API"   │
         └────────────┬────────────┘
                      │
                      ▼
         ┌────────────────────────┐
         │   CONFIGURE RULES       │
         ├────────────────────────┤
         │ ✓ Retry (3x, Exp)      │
         │ ✓ DLQ (enabled)        │
         │ ✓ Transform (JS)       │
         │ □ Filter (disabled)    │
         │ □ Rate Limit           │
         └────────────┬────────────┘
                      │
                      ▼
         ┌────────────────────────┐
         │    EVENT FLOW           │
         │                         │
         │  Webhook → Transform    │
         │  → Retry → Destination  │
         │  → Success/DLQ          │
         └─────────────────────────┘
```

## Component Hierarchy

```
DashboardLayout
├── DashboardSidebar
│   ├── Logo
│   ├── Navigation Links
│   │   ├── Overview
│   │   ├── Apps
│   │   ├── Connections
│   │   └── Settings
│   └── Quick Actions
│       └── New App Button
│
└── Main Content
    ├── DashboardHeader
    │   ├── Breadcrumb/Page Title
    │   ├── Notifications
    │   ├── Theme Toggle
    │   └── User Button (Clerk)
    │
    └── Page Content
        └── [Dynamic based on route]
```

## User Journey Examples

### 1. Create First App
```
1. Land on /dashboard (see empty state or tutorial)
2. Click "New App" → /dashboard/apps/new
3. Fill form → Submit
4. Redirect to /dashboard/apps/[id]
5. See empty states for sources/destinations
6. Click "Add Source" → Create webhook source
7. Click "Add Destination" → Create HTTP destination
8. Click "New Connection" → Create connection
9. Configure rules → Save
10. Start receiving events!
```

### 2. Monitor Existing Connection
```
1. Go to /dashboard (overview)
2. See recent activity for connection
3. Notice failed events
4. Click connection → /dashboard/connections/[id]
5. See stats showing failures
6. Check Rules tab
7. Adjust retry strategy
8. Save changes
9. Monitor improvement
```

### 3. Debug Failed Events
```
1. Dashboard shows failed events in recent activity
2. Click connection → /dashboard/connections/[id]
3. See DLQ count in stats
4. Navigate to DLQ tab (future feature)
5. Inspect failed event payload
6. Identify issue
7. Update transformation rule
8. Replay failed events
```

## State Management (Future)

When you integrate the backend, consider:

```typescript
// App State
{
  apps: App[],
  currentApp: App | null,
  loading: boolean,
  error: Error | null
}

// Connection State  
{
  connections: Connection[],
  currentConnection: Connection | null,
  stats: ConnectionStats,
  events: Event[]
}

// UI State
{
  activeTab: string,
  filters: FilterState,
  sortBy: string
}
```

## API Endpoints Needed

```
GraphQL/REST endpoints:

# Apps
GET    /api/apps
POST   /api/apps
GET    /api/apps/:id
PUT    /api/apps/:id
DELETE /api/apps/:id

# Sources
GET    /api/apps/:appId/sources
POST   /api/apps/:appId/sources
PUT    /api/sources/:id
DELETE /api/sources/:id

# Destinations
GET    /api/apps/:appId/destinations
POST   /api/apps/:appId/destinations
PUT    /api/destinations/:id
DELETE /api/destinations/:id

# Connections
GET    /api/apps/:appId/connections
POST   /api/apps/:appId/connections
GET    /api/connections/:id
PUT    /api/connections/:id
DELETE /api/connections/:id

# Events
GET    /api/connections/:id/events
GET    /api/events/:id
POST   /api/events/:id/replay

# Stats
GET    /api/apps/:id/stats
GET    /api/connections/:id/stats
GET    /api/dashboard/stats
```

## Quick Start Checklist

- [x] Dashboard layout with sidebar & header
- [x] App management (list, create, detail)
- [x] Source management components
- [x] Destination management components
- [x] Connection management with full rules config
- [x] TypeScript types for all entities
- [ ] Backend API integration
- [ ] Real-time event updates
- [ ] Event logs viewer
- [ ] Error handling & loading states
- [ ] Toast notifications
- [ ] Form validation
- [ ] Connection builder UI
- [ ] Analytics & charts
