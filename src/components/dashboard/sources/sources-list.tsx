'use client';

import { useQuery } from '@apollo/client';
import { GET_SOURCES } from '@/graphql/sources';
import { useWorkspace } from '@/contexts/workspace-context';
import { Button } from '@/components/ui/Button';
import { Plus, Copy, Webhook, Code } from 'lucide-react';
import Link from 'next/link';

const sourceTypeIcons: Record<string, any> = {
  WEBHOOK: Webhook,
  API: Code,
  SCHEDULED: Code,
  CUSTOM: Code,
};

export function SourcesList() {
  const { appId } = useWorkspace();

  const { data, loading, error } = useQuery(GET_SOURCES, {
    variables: { app_id: appId },
    skip: !appId,
  });

  const handleCopyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    // TODO: Show toast notification
  };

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

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {sources.length === 0 ? (
          <div className="rounded-lg border border-dashed p-8 text-center">
            <Webhook className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">No sources yet</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Create your first source to start receiving events
            </p>
            <Button size="sm" className="mt-4">
              <Plus className="mr-2 h-4 w-4" />
              Add Source
            </Button>
          </div>
        ) : (
          sources.map((source: any) => {
            const Icon = sourceTypeIcons[source.type] || Webhook;
            return (
              <div
                key={source.id}
                className="rounded-lg border bg-card p-4 hover:shadow-sm transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-semibold">{source.name}</h4>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">
                          {source.type}
                        </span>
                      </div>
                      {source.description && (
                        <p className="text-sm text-muted-foreground">
                          {source.description}
                        </p>
                      )}
                      {source.url && (
                        <div className="flex items-center space-x-2 mt-2">
                          <code className="text-xs bg-secondary px-2 py-1 rounded">
                            {source.url}
                          </code>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleCopyUrl(source.url!)}
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                        </div>
                      )}
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground mt-2">
                        <span>UUID: {source.uuid}</span>
                        <span className={source.authenticated ? 'text-green-600' : 'text-yellow-600'}>
                          {source.authenticated ? '🔒 Authenticated' : '🔓 Public'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
