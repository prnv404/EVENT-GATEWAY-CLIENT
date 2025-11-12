'use client';

import { Button } from '@/components/ui/Button';
import { Plus, Link2, Settings } from 'lucide-react';
import Link from 'next/link';

const actions = [
  {
    title: 'New Connection',
    description: 'Connect a source to a destination with rules',
    icon: Link2,
    href: '/dashboard/connections/new',
    variant: 'default' as const,
  },
  {
    title: 'New Source',
    description: 'Create an endpoint to receive events',
    icon: Plus,
    href: '/dashboard/sources/new',
    variant: 'outline' as const,
  },
  {
    title: 'New Destination',
    description: 'Add a destination to send events to',
    icon: Settings,
    href: '/dashboard/destinations/new',
    variant: 'outline' as const,
  },
];

export function QuickActions() {
  return (
    <div className="rounded-lg border bg-card p-6">
      <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {actions.map((action) => (
          <Button
            key={action.title}
            variant={action.variant}
            className="h-auto flex-col items-start p-4 space-y-2"
            asChild
          >
            <Link href={action.href}>
              <action.icon className="h-5 w-5" />
              <div className="text-left">
                <p className="font-semibold">{action.title}</p>
                <p className="text-xs text-muted-foreground font-normal">
                  {action.description}
                </p>
              </div>
            </Link>
          </Button>
        ))}
      </div>
    </div>
  );
}
