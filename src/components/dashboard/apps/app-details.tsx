'use client';

import { Activity, TrendingUp, AlertCircle, Clock } from 'lucide-react';

// Mock data - replace with actual API call
const mockAppData = {
  id: '1',
  name: 'E-commerce Platform',
  description: 'Handle order events, payment webhooks, and inventory updates',
  stats: {
    totalEvents: 15420,
    successfulEvents: 14890,
    failedEvents: 230,
    retryingEvents: 300,
    activeConnections: 8,
  },
};

export function AppDetails({ appId }: { appId: string }) {
  // TODO: Fetch actual app data using appId
  const app = mockAppData;

  return (
    <div className="rounded-lg border bg-card p-6">
      <div className="space-y-4">
        <div>
          <h2 className="text-2xl font-bold">{app.name}</h2>
          <p className="text-muted-foreground mt-1">{app.description}</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Activity className="h-4 w-4 text-muted-foreground" />
              <p className="text-sm font-medium text-muted-foreground">
                Total Events
              </p>
            </div>
            <p className="text-3xl font-bold">
              {app.stats.totalEvents.toLocaleString()}
            </p>
          </div>

          <div className="rounded-lg border p-4">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="h-4 w-4 text-green-600" />
              <p className="text-sm font-medium text-muted-foreground">
                Successful
              </p>
            </div>
            <p className="text-3xl font-bold text-green-600">
              {app.stats.successfulEvents.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {((app.stats.successfulEvents / app.stats.totalEvents) * 100).toFixed(
                1
              )}
              % success rate
            </p>
          </div>

          <div className="rounded-lg border p-4">
            <div className="flex items-center space-x-2 mb-2">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <p className="text-sm font-medium text-muted-foreground">Failed</p>
            </div>
            <p className="text-3xl font-bold text-red-600">
              {app.stats.failedEvents.toLocaleString()}
            </p>
          </div>

          <div className="rounded-lg border p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Clock className="h-4 w-4 text-yellow-600" />
              <p className="text-sm font-medium text-muted-foreground">Retrying</p>
            </div>
            <p className="text-3xl font-bold text-yellow-600">
              {app.stats.retryingEvents.toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
