'use client';

import { useState } from 'react';
import { 
  RefreshCw, 
  Save, 
  ChevronDown, 
  Plus, 
  Info,
  RotateCcw,
  ArrowRight,
  XCircle,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

type EventStatus = '404' | '500' | '200' | '201' | '400' | '401' | '403';

interface Event {
  id: string;
  date: string;
  status: EventStatus;
  connection: {
    source: string;
    destination: string;
  };
  attempts: number;
  nextScheduledAttempt: string | null;
  requestBody?: object;
}

// Mock data for events
const mockEvents: Event[] = [
  {
    id: '1',
    date: '2025-11-17 11:21:41',
    status: '404',
    connection: {
      source: 'adfdsf',
      destination: 'dasdf',
    },
    attempts: 2,
    nextScheduledAttempt: '2025-11-17 11:24:13',
    requestBody: { event: 'webhook.received', data: {} },
  },
  {
    id: '2',
    date: '2025-11-17 11:21:41',
    status: '404',
    connection: {
      source: 'adfdsf',
      destination: 'connection',
    },
    attempts: 3,
    nextScheduledAttempt: '2025-11-17 11:25:14',
    requestBody: { event: 'data.sync', payload: {} },
  },
  {
    id: '3',
    date: '2025-11-17 10:15:30',
    status: '500',
    connection: {
      source: 'webhook-1',
      destination: 'api-endpoint',
    },
    attempts: 1,
    nextScheduledAttempt: '2025-11-17 10:20:30',
    requestBody: { event: 'error.occurred' },
  },
  {
    id: '4',
    date: '2025-11-17 09:45:20',
    status: '200',
    connection: {
      source: 'source-a',
      destination: 'destination-b',
    },
    attempts: 1,
    nextScheduledAttempt: null,
    requestBody: { event: 'success.event' },
  },
];

const getStatusColor = (status: EventStatus) => {
  const statusCode = parseInt(status);
  if (statusCode >= 200 && statusCode < 300) {
    return 'bg-green-500/10 text-green-500 border-green-500/20';
  } else if (statusCode >= 400 && statusCode < 500) {
    return 'bg-red-500/10 text-red-500 border-red-500/20';
  } else if (statusCode >= 500) {
    return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
  }
  return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
};

export function EventsView() {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [timeFilter, setTimeFilter] = useState('Last 24 hours');

  // Generate timeline data
  const generateTimeline = () => {
    const now = new Date();
    const timeline = [];
    
    for (let i = 8; i >= 0; i--) {
      const time = new Date(now.getTime() - i * 4 * 60 * 60 * 1000);
      const hours = time.getHours();
      const period = hours >= 12 ? 'PM' : 'AM';
      const hour12 = hours % 12 || 12;
      
      timeline.push({
        label: `Nov ${time.getDate()}, ${hour12}:00 ${period}`,
        timestamp: time.getTime(),
      });
    }
    
    return timeline;
  };

  const timeline = generateTimeline();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold">Events</h1>
          <Info className="h-5 w-5 text-muted-foreground" />
          <Badge variant="secondary" className="rounded-full">
            {mockEvents.length}
          </Badge>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <XCircle className="mr-2 h-4 w-4" />
            Bulk cancel
            <ChevronDown className="ml-2 h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm">
            <RotateCcw className="mr-2 h-4 w-4" />
            Bulk retry
            <ChevronDown className="ml-2 h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm">
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh
          </Button>
          <Button variant="outline" size="sm">
            <Save className="mr-2 h-4 w-4" />
            Save view
          </Button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex items-center gap-2 flex-wrap">
        <Button variant="outline" size="sm" className="gap-2">
          <span className="text-sm">{timeFilter}</span>
          <ChevronDown className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" className="gap-2">
          <span className="text-sm">Status</span>
          <Plus className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" className="gap-2">
          <span className="text-sm">Connections</span>
          <Plus className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" className="gap-2">
          <span className="text-sm">Request Body</span>
          <Plus className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" className="gap-2">
          <span className="text-sm">More filters</span>
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {/* Timeline Visualization */}
      <div className="rounded-lg border bg-card p-4">
        <div className="relative">
          {/* Timeline bar */}
          <div className="flex items-end h-32 gap-1">
            {timeline.map((time, index) => {
              // Simulate event activity (random heights for visualization)
              const eventCount = Math.floor(Math.random() * 6);
              const height = eventCount * 15;
              
              return (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <div className="flex-1 flex items-end w-full">
                    {eventCount > 0 && (
                      <div
                        className="w-full bg-red-500 rounded-t transition-all hover:bg-red-500/80 cursor-pointer"
                        style={{ height: `${height}px` }}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Timeline labels */}
          <div className="flex justify-between mt-2 text-xs text-muted-foreground">
            {timeline.map((time, index) => {
              // Show every other label to avoid crowding
              if (index % 2 === 0) {
                return (
                  <span key={index} className="flex-1 text-center">
                    {time.label}
                  </span>
                );
              }
              return <span key={index} className="flex-1" />;
            })}
          </div>
        </div>
      </div>

      {/* Events Table */}
      <div className="rounded-lg border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-muted/50">
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                  </div>
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Event Date (GMT+5:30)
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Status
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Connection
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Attempts
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Next Scheduled Attempt
                </th>
              </tr>
            </thead>
            <tbody>
              {mockEvents.map((event) => (
                <tr
                  key={event.id}
                  className={cn(
                    'border-b hover:bg-muted/50 cursor-pointer transition-colors',
                    selectedEvent?.id === event.id && 'bg-muted/50'
                  )}
                  onClick={() => setSelectedEvent(event)}
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <input 
                        type="checkbox" 
                        className="rounded" 
                        onClick={(e) => e.stopPropagation()}
                      />
                      <ChevronDown className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm font-mono">
                    {event.date}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-red-500" />
                      <Badge
                        variant="secondary"
                        className={cn(
                          'rounded-md border',
                          getStatusColor(event.status)
                        )}
                      >
                        {event.status}
                      </Badge>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{event.connection.source}</span>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{event.connection.destination}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-center">
                    {event.attempts}
                  </td>
                  <td className="py-3 px-4">
                    {event.nextScheduledAttempt ? (
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-mono">
                          {event.nextScheduledAttempt}
                        </span>
                        <button
                          className="p-1 hover:bg-accent rounded transition-colors"
                          onClick={(e) => {
                            e.stopPropagation();
                            // Handle cancel
                          }}
                        >
                          <XCircle className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                        </button>
                      </div>
                    ) : (
                      <span className="text-sm text-muted-foreground">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Event Details Panel (when an event is selected) */}
      {selectedEvent && (
        <div className="rounded-lg border bg-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Event Details</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedEvent(null)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Event ID</p>
              <p className="text-sm font-mono">{selectedEvent.id}</p>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground mb-1">Event Date</p>
              <p className="text-sm font-mono">{selectedEvent.date}</p>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground mb-1">Status</p>
              <Badge
                variant="secondary"
                className={cn(
                  'rounded-md border',
                  getStatusColor(selectedEvent.status)
                )}
              >
                {selectedEvent.status}
              </Badge>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground mb-1">Connection</p>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{selectedEvent.connection.source}</span>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">{selectedEvent.connection.destination}</span>
              </div>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground mb-1">Request Body</p>
              <pre className="text-xs bg-muted p-3 rounded-md overflow-x-auto">
                {JSON.stringify(selectedEvent.requestBody, null, 2)}
              </pre>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Attempts</p>
                <p className="text-2xl font-bold">{selectedEvent.attempts}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Next Attempt</p>
                {selectedEvent.nextScheduledAttempt ? (
                  <p className="text-sm font-mono">{selectedEvent.nextScheduledAttempt}</p>
                ) : (
                  <p className="text-sm text-muted-foreground">None scheduled</p>
                )}
              </div>
            </div>
            
            <div className="flex gap-2 pt-4">
              <Button variant="default" size="sm">
                <RotateCcw className="mr-2 h-4 w-4" />
                Retry Event
              </Button>
              <Button variant="outline" size="sm">
                <XCircle className="mr-2 h-4 w-4" />
                Cancel Retry
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
