# GraphQL Integration Complete

## ✅ What Was Done

### 1. **GraphQL Schema Integration**
Created TypeScript types matching your exact backend schema in `src/types/graphql-schema.ts`:
- `AppModel`, `SourceModel`, `DestinationModel`, `ConnectionModel`
- All Input DTOs (Create/Update)
- Uses `Int` IDs, `app_id`, `config` as `JSONObject`, etc.

### 2. **GraphQL Queries & Mutations**
Updated all queries in `src/graphql/` to match your backend schema exactly:

**Apps** (`apps.ts`):
- `GET_APPS` - List all apps
- `GET_APP(app_id)` - Single app with nested sources/destinations/connections
- `CREATE_APP`, `UPDATE_APP`, `DELETE_APP`

**Sources** (`sources.ts`):
- `GET_SOURCES(app_id)` - All sources for app
- `GET_SOURCE(id)`
- `CREATE_SOURCE(source: CreateSourceDto!)`
- `UPDATE_SOURCE(id, source)`
- `DELETE_SOURCE(id)`

**Destinations** (`destinations.ts`):
- `GET_DESTINATIONS(app_id)`
- `GET_DESTINATION(id)`
- `CREATE_DESTINATION(destination: CreateDestinationDto!)`
- `UPDATE_DESTINATION(id, destination)`
- `DELETE_DESTINATION(id)`

**Connections** (`connections.ts`):
- `GET_CONNECTIONS` - All connections with source/destination populated
- `GET_CONNECTION(id)`
- `CREATE_CONNECTION(data: CreateConnectionDto!)`
- `CREATE_CONNECTION_WITH_ALL(data: CreateConnectionWithAllDto!)` - Create source + destination + connection in one call
- `UPDATE_CONNECTION(id, data)`
- `DELETE_CONNECTION(id)`

### 3. **Workspace Context** (`src/contexts/workspace-context.tsx`)
Created smart context that provides **Hookdeck-like flat UI** while working with **app-based backend**:

- Automatically creates a default "My Workspace" app if none exists
- Provides `appId` to all components
- Makes UI feel flat (no app selection) but backend still uses `app_id`
- Hook: `useWorkspace()` → `{ appId, currentApp, loading, error }`

### 4. **Clerk Authentication**
Fully integrated with Apollo Client:

**Apollo Client** (`src/lib/apollo-client.ts`):
- Auth link automatically adds `Authorization: Bearer <token>` header
- Uses Clerk's `backend-api` template
- Token included in every GraphQL request

**Apollo Provider** (`src/components/providers/apollo-provider.tsx`):
- Uses `useAuth()` from Clerk
- Gets token with `getToken({ template: 'backend-api' })`
- Sets up token function for Apollo Client

### 5. **Updated Components**

**SourcesList** (`src/components/dashboard/sources/sources-list.tsx`):
- Uses `useQuery(GET_SOURCES, { variables: { app_id: appId } })`
- Shows loading/error states
- Maps real backend data (id, uuid, authenticated, config, etc.)
- Displays authentication status

**CreateSourceForm** (`src/components/dashboard/sources/create-source-form.tsx`):
- Uses `useMutation(CREATE_SOURCE)`
- Gets `appId` from workspace context
- Refetches sources list after creation
- Proper error handling

### 6. **Dashboard Layout**
Updated to include both providers:
```tsx
<ApolloProvider>
  <WorkspaceProvider>
    <Dashboard />
  </WorkspaceProvider>
</ApolloProvider>
```

## 🎯 How It Works

### User Experience (Flat UI):
1. User signs in with Clerk
2. Opens dashboard → WorkspaceProvider automatically creates/loads default app
3. User sees flat interface: Sources, Destinations, Connections
4. User creates source → Uses workspace `app_id` behind the scenes
5. All queries automatically include Clerk JWT token

### Backend Flow:
```
Frontend                     Backend
   ↓                            ↓
useQuery(GET_SOURCES)    →  sources(app_id: Int!)
  + Clerk token          →  Verify JWT
  + workspace app_id     →  Filter by user_id & app_id
   ↓                     ←  Return sources[]
Display sources
```

## 📋 Schema Alignment

### Your Backend Schema:
```graphql
type SourceModel {
  id: Int!
  app_id: Int!
  name: String!
  type: String!
  url: String!
  uuid: String!
  config: JSONObject!
  authenticated: Boolean!
  createdAt: DateTime!
  updatedAt: DateTime!
  disabledAt: DateTime
}

query sources(app_id: Int!): [SourceModel!]!
mutation create_source(source: CreateSourceDto!): SourceModel!
```

### Frontend Implementation:
```typescript
// Query
const { data } = useQuery(GET_SOURCES, {
  variables: { app_id: appId }
});

// Mutation
const [createSource] = useMutation(CREATE_SOURCE, {
  variables: {
    source: {
      app_id: appId,
      name: 'My Source',
      type: 'WEBHOOK',
      url: 'https://...',
      config: {}
    }
  }
});
```

## 🔄 Still TODO (for other components)

### Destinations:
- [ ] Update `DestinationsList` to use `useQuery(GET_DESTINATIONS)`
- [ ] Update `CreateDestinationForm` to use `useMutation(CREATE_DESTINATION)`

### Connections:
- [ ] Update `ConnectionsList` to use `useQuery(GET_CONNECTIONS)`
- [ ] Update `CreateConnectionForm` - use `CREATE_CONNECTION_WITH_ALL` for one-step creation
- [ ] Update `ConnectionDetails` to use `useQuery(GET_CONNECTION)`
- [ ] Update `ConnectionRulesConfig` to parse/update `rules` JSON array

### Dashboard:
- [ ] Update `StatsCards` to aggregate data from all entities
- [ ] Update `RecentActivity` to query events (need events schema)
- [ ] Update `DashboardOverview` to show real counts

### Rules Handling:
The backend stores `rules: [String!]!` as JSON array. You need to:
1. Parse JSON on read: `JSON.parse(connection.rules[0])`
2. Stringify on write: `JSON.stringify(rulesObject)`
3. Or ask backend to change `rules` to `JSONObject` type

## 🚀 Next Steps

1. **Update remaining list components** (destinations, connections) following the same pattern as sources
2. **Update forms** to use GraphQL mutations
3. **Handle rules parsing** for connections
4. **Add toast notifications** for success/error states
5. **Add optimistic updates** for better UX
6. **Handle `config` JSONObject** - let users configure destination auth, retry settings, etc.

## 🧪 Testing

### Test Authentication:
```tsx
import { useAuth } from '@clerk/nextjs';

function TestToken() {
  const { getToken } = useAuth();
  
  useEffect(() => {
    getToken({ template: 'backend-api' }).then(token => {
      console.log('Token:', token);
      // Decode to see claims
      const payload = JSON.parse(atob(token.split('.')[1]));
      console.log('Payload:', payload);
    });
  }, [getToken]);
}
```

### Test GraphQL:
```tsx
function TestQuery() {
  const { appId } = useWorkspace();
  const { data, loading, error } = useQuery(GET_SOURCES, {
    variables: { app_id: appId }
  });
  
  console.log('App ID:', appId);
  console.log('Sources:', data?.sources);
  console.log('Error:', error);
}
```

## 📝 Environment

Make sure `.env.local` has:
```bash
NEXT_PUBLIC_GRAPHQL_URL=http://localhost:4000/graphql

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
```

## 🎨 UI Updates Based on Schema

- ✅ Show `uuid` instead of stats (no stats in backend yet)
- ✅ Show `authenticated` status for sources
- ✅ Use `Int` IDs instead of `String`
- ✅ Use `config: JSONObject` for flexible configuration
- ✅ Handle `pausedAt`/`disabledAt` timestamps
- ✅ Use `full_name` for connections (e.g., "source-name → dest-name")

## 🔧 Tips

1. **Use workspace context everywhere**: `const { appId } = useWorkspace()`
2. **Always skip query if no appId**: `skip: !appId`
3. **Refetch after mutations**: `refetchQueries: [GET_SOURCES]`
4. **Handle loading/error states**: Show spinners and error messages
5. **Parse config objects**: `JSON.parse(source.config)` when needed

## ✨ Benefits

1. **Type-safe** - TypeScript types match GraphQL schema exactly
2. **Automatic auth** - Every request includes Clerk token
3. **Flat UI** - Users see Hookdeck-style interface
4. **App-based backend** - Backend uses proper multi-tenant app model
5. **Future-proof** - Easy to add app switching later if needed
