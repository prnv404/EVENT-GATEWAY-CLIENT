'use client';

import { useQuery } from '@apollo/client';
import { GET_CONNECTIONS } from '@/graphql/connections';
import { Button } from '@/components/ui/Button';
import {
  Plus,
  Link2,
  ArrowRight,
} from 'lucide-react';
import Link from 'next/link';
import { useWorkspace } from '@/contexts/workspace-context';

const statusConfig: Record<string, any> = {
  ACTIVE: { color: 'text-green-600', bg: 'bg-green-100 dark:bg-green-900/20' },
  PAUSED: { color: 'text-yellow-600', bg: 'bg-yellow-100 dark:bg-yellow-900/20' },
  DISABLED: { color: 'text-red-600', bg: 'bg-red-100 dark:bg-red-900/20' },
};

export function ConnectionsList() {
  const { appId } = useWorkspace();

  const { data, loading, error } = useQuery(GET_CONNECTIONS, {
    variables: { appId },
    skip: !appId,
  });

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

  const getStatus = (connection: any) => {
    if (connection.disabledAt) return 'DISABLED';
    if (connection.pausedAt) return 'PAUSED';
    return 'ACTIVE';
  };

  return (
    <div className="space-y-4">
      <div className="space-y-3">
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
          connections.map((connection: any) => {
            const status = getStatus(connection);
            const config = statusConfig[status] || statusConfig.ACTIVE;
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
                        <span
                          className={`text-xs font-medium px-2.5 py-1 rounded-full ${config.bg} ${config.color}`}
                        >
                          {status}
                        </span>
                      </div>
                      {connection.description && (
                        <p className="text-sm text-muted-foreground mt-1">
                          {connection.description}
                        </p>
                      )}
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground mt-2">
                        <span>
                          {connection.source?.name} → {connection.destination?.name}
                        </span>
                        {connection.rules && connection.rules.length > 0 && (
                          <span>{connection.rules.length} rules configured</span>
                        )}
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground" />
                  </div>
                </div>
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
}
