'use client';

import { useState, useMemo } from 'react';
import { useQuery } from '@apollo/client';
import { GET_CONNECTIONS } from '@/graphql/connections';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/input';
import {
  Plus,
  Link2,
  ArrowRight,
  Loader2,
  Search,
  RefreshCw,
  Copy,
  MoreVertical,
  ChevronDown,
} from 'lucide-react';
import Link from 'next/link';
import { useWorkspace } from '@/contexts/workspace-context';

const statusConfig: Record<string, any> = {
  ACTIVE: { color: 'text-green-600', bg: 'bg-green-100 dark:bg-green-900/20' },
  PAUSED: { color: 'text-yellow-600', bg: 'bg-yellow-100 dark:bg-yellow-900/20' },
  DISABLED: { color: 'text-red-600', bg: 'bg-red-100 dark:bg-red-900/20' },
};

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

type SortOrder = 'newest' | 'oldest' | 'name';

export function ConnectionsList() {
  const { appId } = useWorkspace();
  const [pageSize, setPageSize] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('newest');

  const { data, loading, error, fetchMore, networkStatus, refetch } = useQuery(GET_CONNECTIONS, {
    variables: {
      appId,
      first: pageSize,
    },
    skip: !appId,
    notifyOnNetworkStatusChange: true,
  });

  const loadingMore = networkStatus === 3;

  // Extract data before any conditional returns
  const connections = data?.connections?.edges?.map((edge: any) => edge.node) || [];
  const pageInfo = data?.connections?.pageInfo;
  const totalCount = data?.connections?.totalCount || 0;

  const getStatus = (connection: any) => {
    if (connection.disabledAt) return 'DISABLED';
    if (connection.pausedAt) return 'PAUSED';
    return 'ACTIVE';
  };

  // Filter and sort connections - ALL HOOKS MUST BE CALLED BEFORE ANY EARLY RETURNS
  const filteredConnections = useMemo(() => {
    let filtered = connections.filter((conn: any) => {
      const matchesSearch =
        !searchQuery ||
        conn.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        conn.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        conn.source?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        conn.destination?.name?.toLowerCase().includes(searchQuery.toLowerCase());

      const status = getStatus(conn);
      const matchesStatus = statusFilter === 'all' || status.toLowerCase() === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });

    // Sort connections
    filtered.sort((a: any, b: any) => {
      if (sortOrder === 'newest') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      } else if (sortOrder === 'oldest') {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      } else {
        return (a.name || '').localeCompare(b.name || '');
      }
    });

    return filtered;
  }, [connections, searchQuery, statusFilter, sortOrder]);

  // Now handle loading and error states AFTER all hooks
  if (loading && !loadingMore) {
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

  const handleLoadMore = () => {
    if (!pageInfo?.hasNextPage || loadingMore) return;

    fetchMore({
      variables: {
        after: pageInfo.endCursor,
        first: pageSize,
      },
      updateQuery: (prev, { fetchMoreResult }) => {
        if (!fetchMoreResult) return prev;

        return {
          connections: {
            ...fetchMoreResult.connections,
            edges: [...prev.connections.edges, ...fetchMoreResult.connections.edges],
          },
        };
      },
    });
  };

  const handlePageSizeChange = (newSize: number) => {
    setPageSize(newSize);
    refetch({ first: newSize, after: undefined });
  };

  return (
    <div className="space-y-4">
      {/* Top Bar with Filters and Search */}
      <div className="flex flex-wrap items-center gap-2 justify-end">
        {/* Search */}
        <div className="relative flex-1 lg:flex-initial lg:min-w-[240px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Filter by ID or name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-9 bg-background/50"
          />
        </div>

        {/* Status Filter */}
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-9 appearance-none rounded-md border border-input bg-background/50 pl-3 pr-8 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <option value="all">Status</option>
            <option value="active">Active</option>
            <option value="paused">Paused</option>
            <option value="disabled">Disabled</option>
          </select>
          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        </div>

        {/* Sort Order */}
        <div className="relative">
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as SortOrder)}
            className="h-9 appearance-none rounded-md border border-input bg-background/50 pl-3 pr-8 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <option value="newest">Order by Newest → Oldest</option>
            <option value="oldest">Order by Oldest → Newest</option>
            <option value="name">Order by Name</option>
          </select>
          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        </div>
      </div>

      {/* Graph-Style Connection Flow View */}
      {filteredConnections.length === 0 ? (
        <div className="rounded-lg border border-dashed p-8 text-center">
          <Link2 className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-semibold">
            {searchQuery || statusFilter !== 'all' ? 'No connections found' : 'No connections yet'}
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            {searchQuery || statusFilter !== 'all'
              ? 'Try adjusting your filters'
              : 'Connect a source to a destination to start routing events'}
          </p>
          {!searchQuery && statusFilter === 'all' && (
            <Button size="sm" className="mt-4" asChild>
              <Link href="/dashboard/connections/new">
                <Plus className="mr-2 h-4 w-4" />
                New Connection
              </Link>
            </Button>
          )}
        </div>
      ) : (
        <ConnectionsGraph connections={filteredConnections} />
      )}

      {/* Load More Button */}
      {connections.length > 0 && pageInfo?.hasNextPage && (
        <div className="flex flex-col items-center gap-2 pt-4">
          <p className="text-sm text-muted-foreground">
            Showing {filteredConnections.length} of {totalCount} connections
          </p>
          <Button variant="outline" onClick={handleLoadMore} disabled={loadingMore} className="w-full sm:w-auto">
            {loadingMore ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Loading...
              </>
            ) : (
              'Load More'
            )}
          </Button>
        </div>
      )}
    </div>
  );
}

// Hookdeck-style Graph Visualization Component
function ConnectionsGraph({ connections }: { connections: any[] }) {

  // Extract unique sources and destinations
  const sources = Array.from(
    new Map(
      connections
        .filter(c => c.source?.id)
        .map(c => [c.source.id, c.source] as [string | number, any])
    ).values()
  );
  const destinations = Array.from(
    new Map(
      connections
        .filter(c => c.destination?.id)
        .map(c => [c.destination.id, c.destination] as [string | number, any])
    ).values()
  );

  // Group connections by source for layout
  const connectionsBySource = connections.reduce((acc: any, conn: any) => {
    const sourceId = conn.source?.id || 'unknown';
    if (!acc[sourceId]) acc[sourceId] = [];
    acc[sourceId].push(conn);
    return acc;
  }, {});

  return (
    <div className="relative w-full overflow-x-auto pb-4">
      <div className="relative grid grid-cols-[260px_auto_260px] gap-0 min-w-[900px] items-start">
        {/* Absolute positioned SVG overlay for all connection lines */}
        <svg 
          className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" 
          style={{ zIndex: 1 }}
        >
          {connections.map((connection: any, idx: number) => {
            // Calculate source and destination positions
            const sourceIdx = sources.findIndex(s => s.id === connection.source?.id);
            const destIdx = destinations.findIndex(d => d.id === connection.destination?.id);
            
            if (sourceIdx === -1 || destIdx === -1) return null;
            
            // Vertical positioning
            const sourceY = sourceIdx * 60 + 24;
            const connY = idx * 53 + 20;
            const destY = destIdx * 60 + 24;
            
            // Horizontal positions (adjust based on layout)
            const sourceX = 260; // End of left column
            const connStartX = 260 + 96; // Start of connection
            const connEndX = 260 + 200; // Approximate middle width
            const destX = 260 + 200 + 96; // Start of right column
            
            return (
              <g key={`lines-${connection.id}`}>
                {/* Curved line from source to connection */}
                <path
                  d={`M ${sourceX} ${sourceY} C ${sourceX + 50} ${sourceY}, ${connStartX - 50} ${connY}, ${connStartX} ${connY}`}
                  stroke="#444"
                  strokeWidth="2"
                  fill="none"
                  opacity="0.4"
                />
                {/* Curved line from connection to destination */}
                <path
                  d={`M ${connEndX} ${connY} C ${connEndX + 50} ${connY}, ${destX - 50} ${destY}, ${destX} ${destY}`}
                  stroke="#444"
                  strokeWidth="2"
                  fill="none"
                  opacity="0.4"
                />
              </g>
            );
          })}
        </svg>

        {/* Left Column - Sources */}
        <div className="space-y-3 pr-8 relative" style={{ zIndex: 2 }}>
          {sources.map((source: any, sourceIdx: number) => {
            const sourceConnections = connectionsBySource[source.id] || [];
            return (
              <div
                key={source.id}
                id={`source-${source.id}`}
                className="relative rounded-lg border border-input bg-card px-4 py-3 hover:border-primary/50 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <div className="flex h-6 w-6 items-center justify-center rounded bg-primary/10">
                    <Link2 className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm truncate">{source.name}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Middle Column - Connections */}
        <div className="relative px-12" style={{ zIndex: 2 }}>

          {/* Connection Cards */}
          <div className="relative space-y-5" style={{ zIndex: 1 }}>
            {connections.map((connection: any) => {
              const status = connection.disabledAt ? 'DISABLED' : connection.pausedAt ? 'PAUSED' : 'ACTIVE';
              const hasData = connection.rules && connection.rules.length > 0;

              return (
                <Link
                  key={connection.id}
                  href={`/dashboard/connections/${connection.id}`}
                  className="group relative flex items-center gap-2 rounded-lg border border-input bg-card px-3 py-2 hover:border-primary/50 hover:shadow-lg transition-all"
                >
                  {/* Status & Icon */}
                  <div className="flex items-center gap-2">
                    <div
                      className={`h-2 w-2 rounded-full flex-shrink-0 ${
                        status === 'ACTIVE' ? 'bg-green-500' : 
                        status === 'PAUSED' ? 'bg-yellow-500' : 
                        'bg-red-500'
                      }`}
                    />
                  </div>

                  {/* Connection Name */}
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm truncate">{connection.name || 'connection'}</div>
                  </div>

                  {/* Action Icons */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        navigator.clipboard.writeText(connection.id);
                      }}
                      className="p-1 hover:bg-accent rounded opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Copy"
                    >
                      <Copy className="h-3 w-3" />
                    </button>
                    <button
                      onClick={(e) => e.preventDefault()}
                      className="p-1 hover:bg-accent rounded opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Refresh"
                    >
                      <RefreshCw className="h-3 w-3" />
                    </button>
                    {!hasData && (
                      <span className="px-2 py-0.5 text-xs font-medium text-muted-foreground bg-muted/50 rounded">
                        NO DATA
                      </span>
                    )}
                    <button className="p-1 hover:bg-accent rounded">
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Right Column - Destinations */}
        <div className="space-y-3 pl-8 relative" style={{ zIndex: 2 }}>
          {destinations.map((destination: any) => {
            return (
              <div
                key={destination.id}
                id={`dest-${destination.id}`}
                className="relative rounded-lg border border-input bg-card px-4 py-3 hover:border-primary/50 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <div className="flex h-6 w-6 items-center justify-center rounded bg-secondary/50">
                    <Link2 className="h-4 w-4 text-secondary-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm truncate">{destination.name}</div>
                  </div>
                  <button className="p-1 hover:bg-accent rounded">
                    <Copy className="h-3 w-3 text-muted-foreground" />
                  </button>
                  {!connections.some(c => c.destination?.id === destination.id && c.rules?.length > 0) && (
                    <span className="px-2 py-0.5 text-xs font-medium text-muted-foreground bg-muted/50 rounded ml-1">
                      NO DATA
                    </span>
                  )}
                  <button className="p-1 hover:bg-accent rounded">
                    <ArrowRight className="h-3 w-3 text-muted-foreground" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
