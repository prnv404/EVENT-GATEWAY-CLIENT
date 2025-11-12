'use client';

import { TrendingUp, Activity, AlertCircle, CheckCircle } from 'lucide-react';

const stats = [
  {
    name: 'Total Events',
    value: '12,456',
    change: '+12%',
    trend: 'up',
    icon: Activity,
  },
  {
    name: 'Successful',
    value: '11,234',
    change: '+8%',
    trend: 'up',
    icon: CheckCircle,
  },
  {
    name: 'Failed',
    value: '234',
    change: '-5%',
    trend: 'down',
    icon: AlertCircle,
  },
  {
    name: 'Active Connections',
    value: '24',
    change: '+2',
    trend: 'up',
    icon: TrendingUp,
  },
];

export function StatsCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.name}
          className="rounded-lg border bg-card p-6 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <stat.icon className="h-4 w-4 text-muted-foreground" />
              <p className="text-sm font-medium text-muted-foreground">
                {stat.name}
              </p>
            </div>
            <span
              className={`text-xs font-medium ${
                stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {stat.change}
            </span>
          </div>
          <p className="mt-2 text-3xl font-bold">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}
