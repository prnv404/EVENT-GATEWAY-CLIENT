# App Selector Feature

## Overview

Added a **Neon-style branch selector** for switching between apps in the dashboard header.

## Features

### 🎯 App Selector Dropdown
- **Location**: Top-left of dashboard header
- **Shows**: Current app name, slug, and total app count
- **Dropdown**: Lists all user's apps with checkmark on selected

### ✨ Functionality

1. **List All Apps**
   - Fetches all apps from `GET_APPS` query
   - Shows app name and slug
   - Checkmark indicates currently selected app

2. **Switch Apps**
   - Click any app to switch
   - Saves selection to `localStorage`
   - Reloads page to apply new app context
   - All sources/destinations/connections update automatically

3. **Create New App**
   - Click "+ Create New App" button
   - Inline form appears
   - Enter app name → auto-generates slug
   - Creates app and switches to it

4. **Persistence**
   - Selected app stored in `localStorage` as `selectedAppId`
   - Persists across page reloads
   - Falls back to first app if stored app not found

## How It Works

```
User opens dashboard
  ↓
WorkspaceContext checks localStorage for selectedAppId
  ↓
If found → Load that app
If not found → Load first app (or create default)
  ↓
AppSelector shows current app in header
  ↓
User clicks dropdown → Sees all apps
  ↓
User selects different app
  ↓
Saves to localStorage → Reloads page
  ↓
All queries now use new app_id
```

## Components

### `AppSelector` (`src/components/dashboard/app-selector.tsx`)
- Dropdown component with app list
- Create app inline form
- Handles app switching logic

### `WorkspaceContext` (updated)
- Now checks `localStorage` for `selectedAppId`
- Loads selected app on mount
- Falls back to first app if needed

### `DashboardHeader` (updated)
- Now includes `<AppSelector />` in top-left

## Usage

### For Users

1. **View Current App**: Look at top-left of dashboard
2. **Switch Apps**: Click dropdown → Select app
3. **Create App**: Click dropdown → "+ Create New App" → Enter name

### For Developers

```typescript
// Get current app anywhere in dashboard
const { currentApp, appId } = useWorkspace();

// All queries automatically use current app_id
const { data } = useQuery(GET_SOURCES, {
  variables: { app_id: appId }
});
```

## UI Design

Inspired by **Neon's branch selector**:
- Clean dropdown with hover states
- Checkmark for selected item
- Inline creation form
- Backdrop click to close
- Smooth transitions

## Future Enhancements

- [ ] Search/filter apps in dropdown
- [ ] Recent apps section
- [ ] App settings quick access
- [ ] Keyboard shortcuts (Cmd+K)
- [ ] App color/icon customization
- [ ] Favorite/pin apps
- [ ] App usage stats in dropdown

## Technical Details

### State Management
- **Global**: `WorkspaceContext` provides `currentApp` and `appId`
- **Local**: `localStorage.selectedAppId` persists selection
- **Sync**: Page reload ensures all components use new app

### Data Flow
```
AppSelector
  ↓ (user selects app)
localStorage.setItem('selectedAppId', appId)
  ↓
window.location.reload()
  ↓
WorkspaceContext reads localStorage
  ↓
Sets currentApp from selectedAppId
  ↓
All components get new appId via useWorkspace()
```

### Why Page Reload?
- Ensures all GraphQL queries refetch with new app_id
- Clears any cached data from previous app
- Simpler than complex state management
- Fast enough for good UX

## Testing

1. **Create Multiple Apps**:
   ```
   - Open app selector
   - Click "+ Create New App"
   - Create "Development", "Staging", "Production"
   ```

2. **Switch Between Apps**:
   ```
   - Select "Development" → Check sources/destinations update
   - Select "Production" → Verify different data loads
   - Refresh page → Confirm selection persists
   ```

3. **Check Isolation**:
   ```
   - Create source in App A
   - Switch to App B
   - Verify source from App A not visible
   ```

## Migration from Single App

If you had the auto-created "My Workspace":
- It's now just one of many apps
- Users can create additional apps
- Switch between them freely
- Each app has isolated sources/destinations/connections

## Benefits

✅ **Multi-tenancy**: Users can organize by environment, project, client
✅ **Isolation**: Each app's data is separate
✅ **Flexibility**: Easy to switch context
✅ **Familiar UX**: Neon-style selector is intuitive
✅ **Persistent**: Selection saved across sessions
