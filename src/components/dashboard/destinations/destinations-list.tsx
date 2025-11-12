'use client';

import { useQuery } from '@apollo/client';
import { GET_DESTINATIONS } from '@/graphql/destinations';
import { useWorkspace } from '@/contexts/workspace-context';
import { Button } from '@/components/ui/Button';
import { Plus, Globe, Lock } from 'lucide-react';
import Link from 'next/link';

export function DestinationsList() {
  const { appId } = useWorkspace();

  const { data, loading, error } = useQuery(GET_DESTINATIONS, {
    variables: { app_id: appId },
    skip: !appId,
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-muted-foreground">Loading destinations...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border border-destructive bg-destructive/10 p-4">
        <p className="text-sm text-destructive">Error loading destinations: {error.message}</p>
      </div>
    );
  }

  const destinations = data?.destinations || [];

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {destinations.length === 0 ? (
          <div className="rounded-lg border border-dashed p-8 text-center">
            <Globe className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">No destinations yet</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Create your first destination to start sending events
            </p>
            <Button size="sm" className="mt-4">
              <Plus className="mr-2 h-4 w-4" />
              Add Destination
            </Button>
          </div>
        ) : (
          destinations.map((destination: any) => (
            <div
              key={destination.id}
              className="rounded-lg border bg-card p-4 hover:shadow-sm transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3 flex-1">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Globe className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="font-semibold">{destination.name}</h4>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">
                        {destination.type}
                      </span>
                    </div>
                    {destination.description && (
                      <p className="text-sm text-muted-foreground">
                        {destination.description}
                      </p>
                    )}
                    <div className="flex items-center space-x-2 mt-2">
                      <code className="text-xs bg-secondary px-2 py-1 rounded">
                        {destination.url}
                      </code>
                    </div>
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground mt-2">
                      <span>UUID: {destination.uuid}</span>
                      {destination.config && Object.keys(destination.config).length > 0 && (
                        <span className="flex items-center space-x-1">
                          <Lock className="h-3 w-3" />
                          <span>Configured</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
