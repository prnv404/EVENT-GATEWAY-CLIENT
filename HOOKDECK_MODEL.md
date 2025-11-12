# HakunaHook - Hookdeck-Style Architecture

## Overview

The dashboard follows the **Hookdeck model** - a single workspace where users directly manage sources, destinations, and connections. There are no "apps" or project containers.

## Architecture Model

```
Workspace (User Account)
├── Sources (Multiple)
│   └── Each source has a unique webhook URL
├── Destinations (Multiple)
│   └── Each destination has target URL + auth
└── Connections (Multiple)
    ├── Links one Source → one Destination
    └── Contains routing rules (retry, DLQ, transform, etc.)
```

## Key Differences from Previous Model

### ❌ OLD (App-based)
```
App
├── Sources
├── Destinations
└── Connections
```
Users had to create an "App" first, then add sources/destinations under it.

### ✅ NEW (Hookdeck-style)
```
Workspace
├── Sources (flat list)
├── Destinations (flat list)
└── Connections (source → destination)
```
Users directly create sources, destinations, and connections. No app container needed.

## Navigation Structure

```
/dashboard
├── /                           # Overview
├── /connections                # All connections
│   ├── /new                    # Create connection
│   └── /[id]                   # Connection detail + rules
├── /sources                    # All sources
│   ├── /new                    # Create source
│   └── /[id]                   # Source detail (future)
├── /destinations               # All destinations
│   ├── /new                    # Create destination
│   └── /[id]                   # Destination detail (future)
├── /events                     # Event logs (future)
└── /settings                   # Account settings
```

## User Workflow

### 1. Create a Source
```
User clicks "New Source"
  ↓
Fills form:
  - Name: "Shopify Orders"
  - Type: Webhook
  - Description: "Order events from Shopify"
  ↓
Submits → Receives webhook URL
  ↓
Configures Shopify to send to that URL
```

### 2. Create a Destination
```
User clicks "New Destination"
  ↓
Fills form:
  - Name: "Analytics API"
  - Type: HTTP
  - URL: https://analytics.example.com/events
  - Auth: Bearer Token
  ↓
Submits → Destination ready to receive events
```

### 3. Create a Connection
```
User clicks "New Connection"
  ↓
Fills form:
  - Name: "Orders → Analytics"
  - Source: Select "Shopify Orders"
  - Destination: Select "Analytics API"
  - Enable Retry: Yes (3x, Exponential)
  - Enable DLQ: Yes
  ↓
Submits → Connection created
  ↓
Configure advanced rules (transform, filter, rate limit)
```

### 4. Events Flow
```
Shopify sends order event
  ↓
Arrives at Source webhook URL
  ↓
Matches Connection (Shopify Orders → Analytics)
  ↓
Applies rules:
  - Filter (if configured)
  - Transform (if configured)
  - Rate Limit (if configured)
  ↓
Sends to Destination
  ↓
If fails → Retry → DLQ (if all retries fail)
```

## Components Structure

```
src/components/dashboard/
├── sidebar.tsx                  # Nav: Overview, Connections, Sources, Destinations, Events
├── header.tsx                   # Top bar with user menu
├── overview.tsx                 # Dashboard summary cards
├── stats-cards.tsx              # Total events, success rate, etc.
├── quick-actions.tsx            # Quick create buttons
├── recent-activity.tsx          # Recent event feed
│
├── sources/
│   ├── sources-list.tsx         # All sources (no appId filter)
│   └── create-source-form.tsx   # Create new source
│
├── destinations/
│   ├── destinations-list.tsx    # All destinations (no appId filter)
│   └── create-destination-form.tsx
│
└── connections/
    ├── connections-list.tsx     # All connections (no appId filter)
    ├── create-connection-form.tsx
    ├── connection-details.tsx
    └── connection-rules-config.tsx  # Retry, DLQ, Transform, Filter, Rate Limit
```

## Pages Structure

```
src/app/dashboard/
├── layout.tsx                   # Dashboard shell
├── page.tsx                     # Overview with stats
│
├── connections/
│   ├── page.tsx                 # List all connections
│   ├── new/page.tsx             # Create connection
│   └── [id]/page.tsx            # Connection detail + rules
│
├── sources/
│   ├── page.tsx                 # List all sources
│   └── new/page.tsx             # Create source
│
└── destinations/
    ├── page.tsx                 # List all destinations
    └── new/page.tsx             # Create destination
```

## Removed Files/Concepts

- ❌ `/dashboard/apps` - No app management
- ❌ `App` entity as container
- ❌ `appId` parameters in components
- ❌ App selection/filtering

## Quick Start Guide

### For Users

1. **Start Here**: Go to `/dashboard`
2. **Create Source**: Click "New Source" → Get webhook URL
3. **Create Destination**: Click "New Destination" → Add target endpoint
4. **Create Connection**: Click "New Connection" → Link source to destination
5. **Configure Rules**: Open connection → Configure retry/transform/filter
6. **Monitor**: View events in dashboard or connections page

### For Developers

1. **Install**: `pnpm install`
2. **Run**: `pnpm dev`
3. **Navigate**: `http://localhost:3000/dashboard`
4. **Replace Mock Data**: Update API calls in components
5. **Add Backend**: Implement CRUD for sources, destinations, connections

## API Endpoints Needed

```
# Sources
GET    /api/sources           # List all user's sources
POST   /api/sources           # Create source
GET    /api/sources/:id       # Get source details
PUT    /api/sources/:id       # Update source
DELETE /api/sources/:id       # Delete source

# Destinations
GET    /api/destinations      # List all user's destinations
POST   /api/destinations      # Create destination
GET    /api/destinations/:id  # Get destination details
PUT    /api/destinations/:id  # Update destination
DELETE /api/destinations/:id  # Delete destination

# Connections
GET    /api/connections       # List all user's connections
POST   /api/connections       # Create connection
GET    /api/connections/:id   # Get connection details + rules
PUT    /api/connections/:id   # Update connection
DELETE /api/connections/:id   # Delete connection

# Events (Webhook Receiver)
POST   /webhooks/:sourceId    # Receive events at source
GET    /api/events            # List events with filters
GET    /api/events/:id        # Get event details
POST   /api/events/:id/replay # Replay event

# Stats
GET    /api/stats             # Overall workspace stats
GET    /api/connections/:id/stats  # Connection-specific stats
```

## Example Data Flow

```json
// 1. Create Source
POST /api/sources
{
  "name": "Shopify Orders",
  "type": "WEBHOOK",
  "description": "Order events"
}

Response:
{
  "id": "src_abc123",
  "url": "https://api.hakunahook.com/webhooks/src_abc123",
  "name": "Shopify Orders",
  "type": "WEBHOOK"
}

// 2. Create Destination
POST /api/destinations
{
  "name": "Analytics API",
  "type": "HTTP",
  "url": "https://analytics.example.com/events",
  "authType": "BEARER",
  "authConfig": { "token": "..." }
}

Response:
{
  "id": "dst_xyz789",
  "name": "Analytics API",
  "url": "https://analytics.example.com/events"
}

// 3. Create Connection
POST /api/connections
{
  "name": "Orders → Analytics",
  "sourceId": "src_abc123",
  "destinationId": "dst_xyz789",
  "rules": {
    "retry": {
      "enabled": true,
      "maxAttempts": 3,
      "strategy": "EXPONENTIAL"
    },
    "dlq": { "enabled": true }
  }
}

// 4. Event arrives
POST https://api.hakunahook.com/webhooks/src_abc123
{
  "orderId": "12345",
  "amount": 99.99,
  "status": "paid"
}

// 5. System processes
- Identifies source: src_abc123
- Finds connections: Orders → Analytics
- Applies rules
- Sends to destination: https://analytics.example.com/events
```

## Migration Notes

If you had data in the old app-based model:

1. **Sources**: Move from `apps.sources` to top-level `sources`
2. **Destinations**: Move from `apps.destinations` to top-level `destinations`
3. **Connections**: Remove `appId` field, keep `sourceId` and `destinationId`
4. **Remove**: Delete all `App` entities

## Future Enhancements

- [ ] Event logs viewer with filtering
- [ ] Visual connection flow diagram
- [ ] Batch operations (pause all connections, etc.)
- [ ] Connection templates
- [ ] Source/Destination detail pages
- [ ] Event replay interface
- [ ] Real-time monitoring dashboard
- [ ] Webhooks signature verification
- [ ] Custom headers per connection
- [ ] Environment support (dev/staging/prod)

---

**This is the Hookdeck model**: Simple, flat structure where users manage sources, destinations, and connections independently without app containers.
