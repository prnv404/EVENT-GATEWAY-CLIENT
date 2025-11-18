'use client';

import { useState, useMemo } from 'react';
import { useQuery } from '@apollo/client';
import { GET_SOURCES } from '@/graphql/sources';
import { useWorkspace } from '@/contexts/workspace-context';
import { Input } from '@/components/ui/input';
import { Copy, Search, Link2 } from 'lucide-react';
import Link from 'next/link';

type SortOrder = 'newest' | 'oldest' | 'name';

export function SourcesList() {
  const { appId } = useWorkspace();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('newest');

  const { data, loading, error } = useQuery(GET_SOURCES, {
    variables: { app_id: appId },
    skip: !appId,
  });

  const handleCopyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    // TODO: Show toast notification
  };

  // Get source status
  const getStatus = (source: any) => {
    if (source.disabledAt) return 'DISABLED';
    return 'ACTIVE';
  };

  // Filter and sort sources
  const filteredSources = useMemo(() => {
    const sources = data?.sources || [];
    
    let filtered = sources.filter((source: any) => {
      const matchesSearch = !searchQuery || 
        source.name?.toLowerCase().includes(searchQuery.toLowerCase()) || 
        source.uuid?.toLowerCase().includes(searchQuery.toLowerCase());
      
      const status = getStatus(source);
      const matchesStatus = statusFilter === 'all' || status.toLowerCase() === statusFilter.toLowerCase();
      
      const matchesType = typeFilter === 'all' || source.type === typeFilter;
      
      return matchesSearch && matchesStatus && matchesType;
    });

    // Sort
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
  }, [data?.sources, searchQuery, statusFilter, typeFilter, sortOrder]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-muted-foreground">Loading sources...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border border-destructive bg-destructive/10 p-4">
        <p className="text-sm text-destructive">Error loading sources: {error.message}</p>
      </div>
    );
  }

  const sources = data?.sources || [];
  const totalCount = filteredSources.length;

  return (
    <div className="space-y-4">
      {/* Filter Bar */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Filter by ID or name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Status Filter */}
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="all">Status</option>
          <option value="active">Active</option>
          <option value="disabled">Disabled</option>
        </select>

        {/* Type Filter */}
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="px-3 py-2 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="all">Type</option>
          <option value="WEBHOOK">Webhook</option>
          <option value="API">API</option>
          <option value="SCHEDULED">Scheduled</option>
        </select>

        {/* Sort Order */}
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value as SortOrder)}
          className="px-3 py-2 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring ml-auto"
        >
          <option value="newest">Order by Newest → Oldest</option>
          <option value="oldest">Order by Oldest → Newest</option>
          <option value="name">Order by Name</option>
        </select>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-muted-foreground">Loading sources...</div>
        </div>
      ) : filteredSources.length === 0 ? (
        <div className="rounded-lg border border-dashed p-8 text-center">
          <Link2 className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-semibold">No sources found</h3>
          <p className="text-sm text-muted-foreground mt-1">
            {sources.length === 0 
              ? 'Create your first source to start receiving events'
              : 'Try adjusting your filters'}
          </p>
        </div>
      ) : (
        <>
          <div className="rounded-lg border border-input bg-card overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-[2fr_3fr_1fr_1.5fr_1fr] gap-4 px-4 py-3 border-b border-input bg-muted/50 text-xs font-medium text-muted-foreground">
              <div>Source</div>
              <div>Source URL</div>
              <div>Status</div>
              <div>Requests (24h)</div>
              <div>Connections</div>
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-input">
              {filteredSources.map((source: any) => {
                const status = getStatus(source);
                // Mock data for requests and connections - replace with actual data from backend
                const requests24h = 0;
                const connectionsCount = 2;
                const hasData = requests24h > 0;

                return (
                  <Link
                    key={source.id}
                    href={`/dashboard/sources/${source.id}`}
                    className="grid grid-cols-[2fr_3fr_1fr_1.5fr_1fr] gap-4 px-4 py-3 hover:bg-muted/50 transition-colors group"
                  >
                    {/* Source Name */}
                    <div className="flex items-center gap-2">
                      <div className="flex h-6 w-6 items-center justify-center rounded bg-primary/10">
                        <Link2 className="h-3.5 w-3.5 text-primary" />
                      </div>
                      <span className="font-medium text-sm truncate">{source.name}</span>
                    </div>

                    {/* Source URL */}
                    <div className="flex items-center gap-2 min-w-0">
                      <code className="text-xs text-muted-foreground truncate flex-1">
                        {source.url || 'N/A'}
                      </code>
                      {source.url && (
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            handleCopyUrl(source.url);
                          }}
                          className="p-1 hover:bg-accent rounded opacity-0 group-hover:opacity-100 transition-opacity"
                          title="Copy URL"
                        >
                          <Copy className="h-3 w-3" />
                        </button>
                      )}
                    </div>

                    {/* Status */}
                    <div className="flex items-center">
                      <span className={`px-2 py-1 text-xs font-medium rounded ${
                        status === 'ACTIVE' 
                          ? 'bg-green-500/10 text-green-600 dark:text-green-400' 
                          : 'bg-red-500/10 text-red-600 dark:text-red-400'
                      }`}>
                        {status === 'ACTIVE' ? 'Active' : 'Disabled'}
                      </span>
                    </div>

                    {/* Requests (24h) */}
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{requests24h}</span>
                      {!hasData && (
                        <span className="px-2 py-0.5 text-xs font-medium text-muted-foreground bg-muted rounded">
                          NO DATA
                        </span>
                      )}
                    </div>

                    {/* Connections */}
                    <div className="flex items-center">
                      <span className="text-sm">{connectionsCount}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Footer - Pagination Info */}
          <div className="flex items-center justify-between text-sm text-muted-foreground px-2">
            <div>
              Viewing 1-{totalCount} of {totalCount} sources
            </div>
          </div>
        </>
      )}
    </div>
  );
}
