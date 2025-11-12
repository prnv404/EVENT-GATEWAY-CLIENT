'use client';

import { Activity, TrendingUp, AlertCircle, Clock, AlertTriangle } from 'lucide-react';

// Mock data
const mockConnection = {
  id: 'c1',
  name: 'Orders → Analytics',
  description: 'Send order events to analytics platform',
  source: {
    name: 'Order Webhook',
    type: 'WEBHOOK',
  },
  destination: {
    name: 'Analytics Service',
    type: 'HTTP',
  },
  stats: {
    totalEvents: 5200,
    successfulEvents: 5050,
    failedEvents: 100,
    retryingEvents: 50,
    dlqEvents: 12,
    avgProcessingTime: 145,
  },
};

export function ConnectionDetails({ connectionId }: { connectionId: string }) {
  const connection = mockConnection;

  return (
    <div className="space-y-4">
      {/* Connection Info */}
      <div className="rounded-lg border bg-card p-6">
        <div className="space-y-4">
          <div>
            <h2 className="text-2xl font-bold">{connection.name}</h2>
            <p className="text-muted-foreground mt-1">
              {connection.description}
            </p>
          </div>

          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 rounded-full bg-green-600"></div>
              <span className="text-sm font-medium">Active</span>
            </div>
            <div className="text-sm text-muted-foreground">
              Source: <span className="font-medium">{connection.source.name}</span>
            </div>
            <div className="text-sm text-muted-foreground">
              Destination:{' '}
              <span className="font-medium">{connection.destination.name}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-lg border bg-card p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Activity className="h-4 w-4 text-muted-foreground" />
            <p className="text-sm font-medium text-muted-foreground">
              Total Events
            </p>
          </div>
          <p className="text-2xl font-bold">
            {connection.stats.totalEvents.toLocaleString()}
          </p>
        </div>

        <div className="rounded-lg border bg-card p-4">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="h-4 w-4 text-green-600" />
            <p className="text-sm font-medium text-muted-foreground">Successful</p>
          </div>
          <p className="text-2xl font-bold text-green-600">
            {connection.stats.successfulEvents.toLocaleString()}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            {(
              (connection.stats.successfulEvents / connection.stats.totalEvents) *
              100
            ).toFixed(1)}
            % success rate
          </p>
        </div>

        <div className="rounded-lg border bg-card p-4">
          <div className="flex items-center space-x-2 mb-2">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <p className="text-sm font-medium text-muted-foreground">Failed</p>
          </div>
          <p className="text-2xl font-bold text-red-600">
            {connection.stats.failedEvents.toLocaleString()}
          </p>
        </div>

        <div className="rounded-lg border bg-card p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Clock className="h-4 w-4 text-yellow-600" />
            <p className="text-sm font-medium text-muted-foreground">Retrying</p>
          </div>
          <p className="text-2xl font-bold text-yellow-600">
            {connection.stats.retryingEvents.toLocaleString()}
          </p>
        </div>

        <div className="rounded-lg border bg-card p-4">
          <div className="flex items-center space-x-2 mb-2">
            <AlertTriangle className="h-4 w-4 text-orange-600" />
            <p className="text-sm font-medium text-muted-foreground">DLQ</p>
          </div>
          <p className="text-2xl font-bold text-orange-600">
            {connection.stats.dlqEvents.toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}
