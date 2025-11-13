'use client';

import { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_CONNECTIONS } from '@/graphql/connections';
import { Button } from '@/components/ui/Button';
import {
  Plus,
  Link2,
  ArrowRight,
  Loader2,
} from 'lucide-react';
import Link from 'next/link';
import { useWorkspace } from '@/contexts/workspace-context';

const statusConfig: Record<string, any> = {
  ACTIVE: { color: 'text-green-600', bg: 'bg-green-100 dark:bg-green-900/20' },
  PAUSED: { color: 'text-yellow-600', bg: 'bg-yellow-100 dark:bg-yellow-900/20' },
  DISABLED: { color: 'text-red-600', bg: 'bg-red-100 dark:bg-red-900/20' },
};

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

export function ConnectionsList() {
  const { appId } = useWorkspace();
  const [pageSize, setPageSize] = useState(10);

  const { data, loading, error, fetchMore, networkStatus, refetch } = useQuery(GET_CONNECTIONS, {
    variables: { 
      appId,
      first: pageSize,
    },
    skip: !appId,
    notifyOnNetworkStatusChange: true,
  });

  const loadingMore = networkStatus === 3;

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

  const connections = data?.connections?.edges?.map((edge: any) => edge.node) || [];
  const pageInfo = data?.connections?.pageInfo;
  const totalCount = data?.connections?.totalCount || 0;

  const getStatus = (connection: any) => {
    if (connection.disabledAt) return 'DISABLED';
    if (connection.pausedAt) return 'PAUSED';
    return 'ACTIVE';
  };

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
            edges: [
              ...prev.connections.edges,
              ...fetchMoreResult.connections.edges,
            ],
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
      {/* Page Size Selector */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <label htmlFor="pageSize" className="text-sm font-medium text-muted-foreground">
            Show:
          </label>
          <select
            id="pageSize"
            value={pageSize}
            onChange={(e) => handlePageSizeChange(Number(e.target.value))}
            className="rounded-md border border-input bg-background px-3 py-1 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {PAGE_SIZE_OPTIONS.map((size) => (
              <option key={size} value={size}>
                {size} per page
              </option>
            ))}
          </select>
        </div>
        {totalCount > 0 && (
          <p className="text-sm text-muted-foreground">
            Total: {totalCount} connections
          </p>
        )}
      </div>

      {/* Grid Layout */}
      {connections.length === 0 ? (
        <div className="rounded-lg border border-dashed p-8 text-center">
          <Link2 className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-semibold">No connections yet</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Connect a source to a destination to start routing events
          </p>
          <Button size="sm" className="mt-4" asChild>
            <Link href="/dashboard/connections/new">
              <Plus className="mr-2 h-4 w-4" />
              New Connection
            </Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {
          connections.map((connection: any) => {
            const status = getStatus(connection);
            const config = statusConfig[status] || statusConfig.ACTIVE;
            return (
              <Link
                key={connection.id}
                href={`/dashboard/connections/${connection.id}`}
                className="group block rounded-lg border bg-card p-5 hover:shadow-lg hover:border-primary/50 transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <Link2 className="h-4 w-4 text-primary flex-shrink-0" />
                        <h4 className="font-semibold text-base truncate">
                          {connection.full_name || connection.name}
                        </h4>
                      </div>
                      <span
                        className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full ${config.bg} ${config.color}`}
                      >
                        {status}
                      </span>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0" />
                  </div>
                  
                  {connection.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {connection.description}
                    </p>
                  )}
                  
                  <div className="pt-2 border-t border-border/50">
                    <div className="flex flex-col gap-1 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <span className="font-medium">Source:</span>
                        <span className="truncate">{connection.source?.name || 'N/A'}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="font-medium">Destination:</span>
                        <span className="truncate">{connection.destination?.name || 'N/A'}</span>
                      </div>
                      {connection.rules && connection.rules.length > 0 && (
                        <div className="text-xs text-primary mt-1">
                          {connection.rules.length} rules configured
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            );
          })
          }
        </div>
      )}

      {/* Load More Button */}
      {connections.length > 0 && pageInfo?.hasNextPage && (
        <div className="flex flex-col items-center gap-2 pt-4">
          <p className="text-sm text-muted-foreground">
            Showing {connections.length} of {totalCount} connections
          </p>
          <Button
            variant="outline"
            onClick={handleLoadMore}
            disabled={loadingMore}
            className="w-full sm:w-auto"
          >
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
