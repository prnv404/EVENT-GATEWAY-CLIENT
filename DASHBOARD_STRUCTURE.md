# HakunaHook Dashboard Structure

## Overview

A comprehensive dashboard structure for managing async event flows, similar to Hookdeck. The system follows a hierarchical model: **Apps → Sources/Destinations → Connections → Rules**.

## Architecture

### 📁 Hierarchy

```
App
├── Sources (event inputs)
├── Destinations (event outputs)
└── Connections (source → destination with rules)
    ├── Retry Rules
    ├── Dead Letter Queue (DLQ)
    ├── Transformation Rules
    ├── Filter Rules
    └── Rate Limit Rules
```

## Type System

### Core Entities

**App** (`/src/types/dashboard.ts`)
- Container for organizing event flows
- Has multiple sources, destinations, and connections
- Tracks aggregate stats across all connections

**Source** (`SourceType`)
- `WEBHOOK` - HTTP endpoints receiving webhooks
- `API` - Direct API integrations
- `SCHEDULED` - Time-based triggers
- `CUSTOM` - Custom integrations

**Destination** (`DestinationType`)
- `HTTP` - Standard HTTP endpoints
- `WEBHOOK` - Webhook delivery
- `FUNCTION` - Serverless functions
- `CUSTOM` - Custom handlers

**Connection**
- Links a source to a destination
- Contains routing rules and transformations
- Status: `ACTIVE`, `PAUSED`, `DISABLED`

### Rule Types

**1. Retry Rules**
- Strategies: `LINEAR`, `EXPONENTIAL`, `FIXED`
- Configurable max attempts, backoff rates, timeouts
- Automatic retry on failures

**2. Dead Letter Queue (DLQ)**
- Failed events after retry exhaustion
- Manual inspection and reprocessing
- Separate destination for DLQ events

**3. Transformation Rules**
- Types: `JAVASCRIPT`, `JSONATA`, `TEMPLATE`
- Modify payload before delivery
- Access to full event context

**4. Filter Rules**
- Conditional event processing
- Operators: `EQUALS`, `NOT_EQUALS`, `CONTAINS`, `GREATER_THAN`, etc.
- Match ALL or ANY conditions

**5. Rate Limit Rules**
- Control delivery rate
- Per second/minute/hour limits
- Burst size configuration

## Routes & Pages

### Main Dashboard
- **`/dashboard`** - Overview with stats and recent activity
- Stats cards for total events, success rate, failures
- Quick actions for creating apps and connections
- Recent activity feed

### App Management
- **`/dashboard/apps`** - List all apps
- **`/dashboard/apps/new`** - Create new app
- **`/dashboard/apps/[id]`** - App details with tabs:
  - Connections tab
  - Sources tab
  - Destinations tab

### Connection Management
- **`/dashboard/connections`** - All connections (via sidebar)
- **`/dashboard/connections/[id]`** - Connection details:
  - Performance stats
  - Rules configuration (5 tabs)
  - Event logs

## Components Structure

```
src/components/dashboard/
├── header.tsx                 # Top navigation bar
├── sidebar.tsx                # Main navigation sidebar
├── stats-cards.tsx            # Dashboard stats overview
├── quick-actions.tsx          # Quick action buttons
├── recent-activity.tsx        # Recent events feed
│
├── apps/
│   ├── apps-list.tsx          # Grid of app cards
│   ├── create-app-form.tsx    # New app form
│   ├── app-details.tsx        # App stats and info
│   └── app-tabs.tsx           # Tabbed view (sources/destinations/connections)
│
├── sources/
│   └── sources-list.tsx       # Source management
│
├── destinations/
│   └── destinations-list.tsx  # Destination management
│
└── connections/
    ├── connections-list.tsx           # Connection cards with rules indicators
    ├── connection-details.tsx         # Connection stats
    └── connection-rules-config.tsx    # Comprehensive rules editor
```

## Key Features Implemented

### Dashboard Overview
✅ Real-time stats cards (total, successful, failed, active connections)
✅ Trend indicators with percentage changes
✅ Quick action cards for common tasks
✅ Recent activity feed with status indicators

### App Management
✅ Visual app cards with statistics
✅ Success rate calculations
✅ Create/edit app forms
✅ Tabbed interface for sources, destinations, connections

### Source Management
✅ Multiple source types (Webhook, API, Scheduled)
✅ URL generation and copy functionality
✅ Event statistics per source
✅ Empty state with CTAs

### Destination Management
✅ HTTP/Webhook destinations
✅ Authentication types (Bearer, API Key, OAuth2, Basic)
✅ Response time tracking
✅ Success/failure metrics

### Connection Management
✅ Visual connection cards showing source → destination
✅ Status badges (Active, Paused, Disabled)
✅ Rules indicators (Retry, Transform, Filter, DLQ)
✅ Comprehensive stats (total, success, failed, retrying, DLQ)

### Rules Configuration
✅ **Retry Rules**
  - Multiple strategies with configuration
  - Exponential backoff support
  - Timeout controls

✅ **DLQ Configuration**
  - Enable/disable toggle
  - Max retry threshold
  - Helpful descriptions

✅ **Transformation Engine**
  - JavaScript/JSONata/Template support
  - Code editor with syntax hints
  - Payload access

✅ **Filter System**
  - Multiple conditions
  - AND/OR logic
  - Various operators

✅ **Rate Limiting**
  - Per second/minute/hour limits
  - Burst size configuration

## Mock Data

All components use mock data for demonstration. Replace with actual API calls:

- **Apps List**: `mockApps` in `apps-list.tsx`
- **Sources**: `mockSources` in `sources-list.tsx`
- **Destinations**: `mockDestinations` in `destinations-list.tsx`
- **Connections**: `mockConnections` in `connections-list.tsx`

## Next Steps

### Backend Integration
1. Create GraphQL/REST API endpoints for:
   - Apps CRUD
   - Sources/Destinations CRUD
   - Connections CRUD
   - Rules configuration
   - Event tracking and logs

2. Replace mock data with API calls using Apollo Client (already configured)

3. Add authentication checks (Clerk is already set up)

### Additional Features to Build
- [ ] Event logs viewer with filtering
- [ ] Real-time event streaming (WebSocket/SSE)
- [ ] Batch operations on connections
- [ ] Event replay functionality
- [ ] Monitoring and alerting
- [ ] API key management
- [ ] Team/organization support
- [ ] Webhook signature verification
- [ ] Event transformation testing UI
- [ ] Connection templates
- [ ] Analytics and reporting
- [ ] Export/import configurations

### UI Enhancements
- [ ] Loading states
- [ ] Error boundaries
- [ ] Toast notifications
- [ ] Confirmation dialogs
- [ ] Drag-and-drop connection builder
- [ ] Visual flow diagram
- [ ] Dark mode optimization
- [ ] Mobile responsiveness

## Development

### Running the Dashboard

```bash
cd client
pnpm install
pnpm dev
```

Navigate to `http://localhost:3000/dashboard`

### Tech Stack
- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS 4
- **Components**: shadcn/ui (Radix UI)
- **Icons**: Lucide React
- **Auth**: Clerk
- **API**: Apollo Client (GraphQL)
- **Animations**: Framer Motion

## File Reference

### Types
- `src/types/dashboard.ts` - All TypeScript interfaces

### Pages
- `src/app/dashboard/layout.tsx` - Dashboard layout wrapper
- `src/app/dashboard/page.tsx` - Main dashboard
- `src/app/dashboard/apps/page.tsx` - Apps list
- `src/app/dashboard/apps/new/page.tsx` - Create app
- `src/app/dashboard/apps/[id]/page.tsx` - App details
- `src/app/dashboard/connections/[id]/page.tsx` - Connection details

### Components
All dashboard components are in `src/components/dashboard/` organized by feature.

---

**Note**: This is a frontend structure. You'll need to implement the backend API to handle actual event processing, storage, and delivery.
