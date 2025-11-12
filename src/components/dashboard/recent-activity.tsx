'use client';

import { EventStatus } from '@/types/dashboard';
import { CheckCircle, XCircle, Clock, AlertTriangle } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

const recentEvents = [
  {
    id: '1',
    connection: 'Payment Webhook → Analytics',
    status: EventStatus.DELIVERED,
    timestamp: '2 minutes ago',
  },
  {
    id: '2',
    connection: 'User Registration → Email Service',
    status: EventStatus.DELIVERED,
    timestamp: '5 minutes ago',
  },
  {
    id: '3',
    connection: 'Order Created → Inventory',
    status: EventStatus.FAILED,
    timestamp: '12 minutes ago',
  },
  {
    id: '4',
    connection: 'Payment Webhook → Notification',
    status: EventStatus.RETRYING,
    timestamp: '18 minutes ago',
  },
  {
    id: '5',
    connection: 'User Update → CRM',
    status: EventStatus.DELIVERED,
    timestamp: '25 minutes ago',
  },
];

const statusConfig = {
  [EventStatus.DELIVERED]: {
    icon: CheckCircle,
    color: 'text-green-600',
    bg: 'bg-green-100 dark:bg-green-900/20',
  },
  [EventStatus.FAILED]: {
    icon: XCircle,
    color: 'text-red-600',
    bg: 'bg-red-100 dark:bg-red-900/20',
  },
  [EventStatus.RETRYING]: {
    icon: Clock,
    color: 'text-yellow-600',
    bg: 'bg-yellow-100 dark:bg-yellow-900/20',
  },
  [EventStatus.PENDING]: {
    icon: Clock,
    color: 'text-blue-600',
    bg: 'bg-blue-100 dark:bg-blue-900/20',
  },
  [EventStatus.PROCESSING]: {
    icon: Clock,
    color: 'text-blue-600',
    bg: 'bg-blue-100 dark:bg-blue-900/20',
  },
  [EventStatus.DLQ]: {
    icon: AlertTriangle,
    color: 'text-orange-600',
    bg: 'bg-orange-100 dark:bg-orange-900/20',
  },
};

export function RecentActivity() {
  return (
    <div className="rounded-lg border bg-card">
      <div className="p-6 border-b">
        <h2 className="text-lg font-semibold">Recent Activity</h2>
        <p className="text-sm text-muted-foreground">
          Latest events across all connections
        </p>
      </div>
      <ScrollArea className="h-[400px]">
        <div className="p-6 space-y-4">
          {recentEvents.map((event) => {
            const config = statusConfig[event.status];
            const StatusIcon = config.icon;

            return (
              <div
                key={event.id}
                className="flex items-center justify-between py-3 border-b last:border-0"
              >
                <div className="flex items-center space-x-4">
                  <div className={`p-2 rounded-full ${config.bg}`}>
                    <StatusIcon className={`h-4 w-4 ${config.color}`} />
                  </div>
                  <div>
                    <p className="font-medium">{event.connection}</p>
                    <p className="text-sm text-muted-foreground">
                      {event.timestamp}
                    </p>
                  </div>
                </div>
                <span
                  className={`text-xs font-medium px-2.5 py-1 rounded-full ${config.bg} ${config.color}`}
                >
                  {event.status}
                </span>
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
}
