'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Workflow,
  Settings,
  Plus,
  Webhook,
  Globe,
  Activity,
  Merge,
  SquareMousePointer,
  Zap
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

const navigation = [
  {
    name: 'Overview',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    name:"Playground",
    href:"/dashboard/playground",
    icon:Zap
  },
  {
    name: 'Connections',
    href: '/dashboard/connections',
    icon: Workflow,
  },
  {
    name: 'Sources',
    href: '/dashboard/sources',
    icon: Webhook,
  },
  {
    name: 'Destinations',
    href: '/dashboard/destinations',
    icon: Globe,
  },
  {
    name: "Transforms",
    href:"/dashboard/transforms",
    icon:Merge
  },
  {
    name:"Requests",
    href:"/dashboard/requests",
    icon:SquareMousePointer
  },
  {
    name: 'Events',
    href: '/dashboard/events',
    icon: Activity,
  },

  {
    name: 'Settings',
    href: '/dashboard/settings',
    icon: Settings,
  },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-screen w-64 flex-col border-r bg-card">
      {/* Logo */}
      <div className="flex h-16 items-center border-b px-6">
        <Link href="/dashboard" className="flex items-center space-x-2">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            <Workflow className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold">EVENT GATEWAY</span>
        </Link>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3 py-4">
        <div className="space-y-1">
          {navigation.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== '/dashboard' && pathname?.startsWith(item.href));

            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                )}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </div>

        <Separator className="my-4" />

        {/* Quick Actions */}
        <div className="space-y-2">
          <p className="px-3 text-xs font-semibold text-muted-foreground">
            Quick Actions
          </p>
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-start"
            asChild
          >
            <Link href="/dashboard/connections/new">
              <Plus className="mr-2 h-4 w-4" />
              New Connection
            </Link>
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-start"
            asChild
          >
            <Link href="/dashboard/sources/new">
              <Plus className="mr-2 h-4 w-4" />
              New Source
            </Link>
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-start"
            asChild
          >
            <Link href="/dashboard/destinations/new">
              <Plus className="mr-2 h-4 w-4" />
              New Destination
            </Link>
          </Button>
        </div>
        {/* Usage Box */}
<div className="mt-4 rounded-lg border bg-muted/30 p-4">
  <p className="text-sm font-medium text-muted-foreground">
    Included events
  </p>

  {/* Progress bar */}
  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
    <div
      className="h-full bg-primary"
      style={{ width: `0%` }} // <-- replace with dynamic percentage
    />
  </div>

  <p className="mt-2 text-xs text-muted-foreground">
    0 / 10,000 events used
  </p>

  <Button className="mt-3 w-full" size="sm" variant="secondary">
    Upgrade plan
  </Button>
</div>

      </ScrollArea>
    </div>

  );
}
