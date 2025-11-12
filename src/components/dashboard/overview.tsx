'use client';

import Link from 'next/link';
import { ArrowRight, Webhook, Globe, Workflow } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function DashboardOverview() {
  // Mock counts - replace with actual data
  const stats = {
    sources: 5,
    destinations: 8,
    connections: 12,
  };

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {/* Sources Overview */}
      <Link
        href="/dashboard/sources"
        className="group rounded-lg border bg-card p-6 hover:shadow-md transition-shadow"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 rounded-lg bg-primary/10">
            <Webhook className="h-6 w-6 text-primary" />
          </div>
          <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
        </div>
        <h3 className="text-2xl font-bold">{stats.sources}</h3>
        <p className="text-sm text-muted-foreground mt-1">Active Sources</p>
        <p className="text-xs text-muted-foreground mt-2">
          Endpoints receiving events
        </p>
      </Link>

      {/* Destinations Overview */}
      <Link
        href="/dashboard/destinations"
        className="group rounded-lg border bg-card p-6 hover:shadow-md transition-shadow"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 rounded-lg bg-primary/10">
            <Globe className="h-6 w-6 text-primary" />
          </div>
          <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
        </div>
        <h3 className="text-2xl font-bold">{stats.destinations}</h3>
        <p className="text-sm text-muted-foreground mt-1">Destinations</p>
        <p className="text-xs text-muted-foreground mt-2">
          Endpoints sending events to
        </p>
      </Link>

      {/* Connections Overview */}
      <Link
        href="/dashboard/connections"
        className="group rounded-lg border bg-card p-6 hover:shadow-md transition-shadow"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 rounded-lg bg-primary/10">
            <Workflow className="h-6 w-6 text-primary" />
          </div>
          <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
        </div>
        <h3 className="text-2xl font-bold">{stats.connections}</h3>
        <p className="text-sm text-muted-foreground mt-1">Active Connections</p>
        <p className="text-xs text-muted-foreground mt-2">
          Source to destination routes
        </p>
      </Link>
    </div>
  );
}
