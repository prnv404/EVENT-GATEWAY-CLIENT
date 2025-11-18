'use client';

import Link from 'next/link';
import { App } from '@/types/dashboard';
import { Activity, TrendingUp, AlertCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

// Mock data - replace with actual API call
const mockApps: App[] = [
  {
    id: '1',
    name: 'E-commerce Platform',
    description: 'Handle order events, payment webhooks, and inventory updates',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-20T14:30:00Z',
    userId: 'user1',
    sources: [],
    destinations: [],
    connections: [],
    stats: {
      totalEvents: 15420,
      successfulEvents: 14890,
      failedEvents: 230,
      retryingEvents: 300,
      activeConnections: 8,
    },
  },
  {
    id: '2',
    name: 'Marketing Automation',
    description: 'User events, email triggers, and analytics tracking',
    createdAt: '2024-01-10T09:00:00Z',
    updatedAt: '2024-01-19T11:20:00Z',
    userId: 'user1',
    sources: [],
    destinations: [],
    connections: [],
    stats: {
      totalEvents: 8960,
      successfulEvents: 8750,
      failedEvents: 110,
      retryingEvents: 100,
      activeConnections: 5,
    },
  },
  {
    id: '3',
    name: 'IoT Data Pipeline',
    description: 'Device telemetry, alerts, and data aggregation',
    createdAt: '2024-01-05T08:00:00Z',
    updatedAt: '2024-01-18T16:45:00Z',
    userId: 'user1',
    sources: [],
    destinations: [],
    connections: [],
    stats: {
      totalEvents: 45000,
      successfulEvents: 44200,
      failedEvents: 500,
      retryingEvents: 300,
      activeConnections: 12,
    },
  },
];

export function AppsList() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 cursor-pointer">
      {mockApps.map((app) => (
        <Link
          key={app.id}
          href={`/dashboard/apps/${app.id}`}
          className="group rounded-lg border bg-card p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
        >
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                {app.name}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {app.description}
              </p>
            </div>

            {app.stats && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="flex items-center space-x-1">
                    <Activity className="h-3 w-3 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">Total Events</p>
                  </div>
                  <p className="text-2xl font-bold">
                    {app.stats.totalEvents.toLocaleString()}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center space-x-1">
                    <TrendingUp className="h-3 w-3 text-green-600" />
                    <p className="text-xs text-muted-foreground">Success Rate</p>
                  </div>
                  <p className="text-2xl font-bold text-green-600">
                    {(
                      (app.stats.successfulEvents / app.stats.totalEvents) *
                      100
                    ).toFixed(1)}
                    %
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center space-x-1">
                    <AlertCircle className="h-3 w-3 text-red-600" />
                    <p className="text-xs text-muted-foreground">Failed</p>
                  </div>
                  <p className="text-lg font-semibold text-red-600">
                    {app.stats.failedEvents.toLocaleString()}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Connections</p>
                  <p className="text-lg font-semibold">
                    {app.stats.activeConnections}
                  </p>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-2 border-t">
              <span className="text-xs text-muted-foreground">
                Updated{' '}
                {new Date(app.updatedAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                })}
              </span>
              <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
