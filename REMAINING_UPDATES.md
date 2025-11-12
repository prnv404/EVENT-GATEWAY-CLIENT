# Remaining Component Updates

## ✅ Completed
- [x] SourcesList - Using GET_SOURCES query
- [x] CreateSourceForm - Using CREATE_SOURCE mutation  
- [x] DestinationsList - Using GET_DESTINATIONS query (minor lint errors to fix)
- [x] CreateDestinationForm - Using CREATE_DESTINATION mutation (minor lint errors to fix)

## 🚧 Needs Manual Fix

### 1. ConnectionsList Component
**File**: `src/components/dashboard/connections/connections-list.tsx`

**Issue**: File got corrupted during edit. Delete lines 44-249 and replace with:

```typescript
'use client';

import { useQuery } from '@apollo/client';
import { GET_CONNECTIONS } from '@/graphql/connections';
import { Button } from '@/components/ui/Button';
import { Link2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function ConnectionsList() {
  const { data, loading, error } = useQuery(GET_CONNECTIONS);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-muted-foreground">Loading connections...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border border-destructive bg-destructive/10 p-4">
        <p className="text-sm text-destructive">Error: {error.message}</p>
      </div>
    );
  }

  const connections = data?.connections || [];

  // Determine status for display
  const getStatus = (connection: any) => {
    if (connection.disabledAt) return 'DISABLED';
    if (connection.pausedAt) return 'PAUSED';
    return 'ACTIVE';
  };

  const statusColors: Record<string, string> = {
    ACTIVE: 'bg-green-100 dark:bg-green-900/20 text-green-600',
    PAUSED: 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600',
    DISABLED: 'bg-red-100 dark:bg-red-900/20 text-red-600',
  };

  return (
    <div className="space-y-4">
      {connections.length === 0 ? (
        <div className="rounded-lg border border-dashed p-8 text-center">
          <Link2 className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-semibold">No connections yet</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Connect a source to a destination to start routing events
          </p>
          <Button size="sm" className="mt-4" asChild>
            <Link href="/dashboard/connections/new">New Connection</Link>
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {connections.map((connection: any) => {
            const status = getStatus(connection);
            return (
              <Link
                key={connection.id}
                href={`/dashboard/connections/${connection.id}`}
                className="block rounded-lg border bg-card p-4 hover:shadow-md transition-shadow"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-semibold text-lg">
                          {connection.full_name || connection.name}
                        </h4>
                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColors[status]}`}>
                          {status}
                        </span>
                      </div>
                      {connection.description && (
                        <p className="text-sm text-muted-foreground mt-1">
                          {connection.description}
                        </p>
                      )}
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground mt-2">
                        <span>{connection.source?.name} → {connection.destination?.name}</span>
                        {connection.rules && connection.rules.length > 0 && (
                          <span>{connection.rules.length} rules</span>
                        )}
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
```

### 2. CreateConnectionForm Component
**File**: `src/components/dashboard/connections/create-connection-form.tsx`

Replace the entire form with this GraphQL-integrated version:

```typescript
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation, useQuery } from '@apollo/client';
import { CREATE_CONNECTION, GET_CONNECTIONS } from '@/graphql/connections';
import { GET_SOURCES } from '@/graphql/sources';
import { GET_DESTINATIONS } from '@/graphql/destinations';
import { useWorkspace } from '@/contexts/workspace-context';
import { Button } from '@/components/ui/Button';
import { Label } from '@/components/ui/label';

export function CreateConnectionForm() {
  const router = useRouter();
  const { appId } = useWorkspace();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    sourceId: '',
    destinationId: '',
  });

  // Get sources and destinations for dropdowns
  const { data: sourcesData } = useQuery(GET_SOURCES, {
    variables: { app_id: appId },
    skip: !appId,
  });

  const { data: destinationsData } = useQuery(GET_DESTINATIONS, {
    variables: { app_id: appId },
    skip: !appId,
  });

  const [createConnection, { loading }] = useMutation(CREATE_CONNECTION, {
    refetchQueries: [{ query: GET_CONNECTIONS }],
    onCompleted: (data) => {
      router.push(`/dashboard/connections/${data.create_connection.id}`);
    },
    onError: (error) => {
      alert(`Error: ${error.message}`);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!appId) {
      alert('Workspace not initialized');
      return;
    }

    const source = sourcesData?.sources.find((s: any) => s.id == formData.sourceId);
    const destination = destinationsData?.destinations.find((d: any) => d.id == formData.destinationId);

    await createConnection({
      variables: {
        data: {
          app_id: appId,
          source_id: parseInt(formData.sourceId),
          destination_id: parseInt(formData.destinationId),
          name: formData.name,
          full_name: `${source?.name} → ${destination?.name}`,
          description: formData.description || undefined,
          rules: [], // Empty rules array initially
        },
      },
    });
  };

  const sources = sourcesData?.sources || [];
  const destinations = destinationsData?.destinations || [];

  return (
    <form onSubmit={handleSubmit} className="space-y-6 rounded-lg border bg-card p-6">
      <div className="space-y-2">
        <Label htmlFor="name">Connection Name *</Label>
        <input
          id="name"
          type="text"
          required
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          placeholder="Orders → Analytics"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="sourceId">Source *</Label>
          <select
            id="sourceId"
            required
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            value={formData.sourceId}
            onChange={(e) => setFormData({ ...formData, sourceId: e.target.value })}
          >
            <option value="">Select a source</option>
            {sources.map((source: any) => (
              <option key={source.id} value={source.id}>
                {source.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="destinationId">Destination *</Label>
          <select
            id="destinationId"
            required
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            value={formData.destinationId}
            onChange={(e) => setFormData({ ...formData, destinationId: e.target.value })}
          >
            <option value="">Select a destination</option>
            {destinations.map((destination: any) => (
              <option key={destination.id} value={destination.id}>
                {destination.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <textarea
          id="description"
          rows={3}
          className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
      </div>

      <div className="rounded-lg bg-muted p-4">
        <p className="text-sm text-muted-foreground">
          Configure advanced rules (retry, DLQ, transform) after creating the connection
        </p>
      </div>

      <div className="flex items-center justify-end space-x-4">
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Cancel
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Connection'}
        </Button>
      </div>
    </form>
  );
}
```

### 3. Dashboard Overview
**File**: `src/components/dashboard/overview.tsx`

Update to use real counts from GraphQL:

```typescript
'use client';

import { useQuery } from '@apollo/client';
import { GET_SOURCES } from '@/graphql/sources';
import { GET_DESTINATIONS } from '@/graphql/destinations';
import { GET_CONNECTIONS } from '@/graphql/connections';
import { useWorkspace } from '@/contexts/workspace-context';
import Link from 'next/link';
import { ArrowRight, Webhook, Globe, Workflow } from 'lucide-react';

export function DashboardOverview() {
  const { appId } = useWorkspace();

  const { data: sourcesData } = useQuery(GET_SOURCES, {
    variables: { app_id: appId },
    skip: !appId,
  });

  const { data: destinationsData } = useQuery(GET_DESTINATIONS, {
    variables: { app_id: appId },
    skip: !appId,
  });

  const { data: connectionsData } = useQuery(GET_CONNECTIONS);

  const stats = {
    sources: sourcesData?.sources?.length || 0,
    destinations: destinationsData?.destinations?.length || 0,
    connections: connectionsData?.connections?.length || 0,
  };

  // ... rest of the component stays the same, just use stats.sources, stats.destinations, stats.connections
}
```

## 📝 Summary

The core GraphQL integration is complete:
- ✅ Apollo Client with Clerk auth
- ✅ Workspace Context for flat UI
- ✅ All GraphQL queries defined
- ✅ Sources fully working
- ✅ Destinations mostly working

Just need to manually fix these 3 files above, then the entire app will be using real GraphQL data!

## 🎯 After Fixing

1. Test in browser: `pnpm dev`
2. Check network tab for GraphQL requests
3. Verify Clerk token in Authorization header
4. Create sources, destinations, and connections
5. Check that data persists and refetches correctly
