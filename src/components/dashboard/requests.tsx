'use client';

import { useState } from 'react';
import { 
  RefreshCw, 
  Save, 
  ChevronDown, 
  Plus, 
  Info,
  Check,
  Clock,
  X,
  RotateCcw
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

type RequestStatus = 'accepted' | 'rejected' | 'pending';

interface Request {
  id: string;
  date: string;
  status: RequestStatus;
  source: string;
  createdEvents: number;
  ignoredEvents: number;
  requestBody: object;
}

// Mock data for requests
const mockRequests: Request[] = [
  {
    id: '1',
    date: '2025-11-17 11:21:39',
    status: 'accepted',
    source: 'adfdsf',
    createdEvents: 2,
    ignoredEvents: 0,
    requestBody: { event: 'user.signup', userId: '123' },
  },
  {
    id: '2',
    date: '2025-11-17 10:15:22',
    status: 'accepted',
    source: 'webhook-1',
    createdEvents: 1,
    ignoredEvents: 0,
    requestBody: { event: 'order.created', orderId: '456' },
  },
  {
    id: '3',
    date: '2025-11-17 09:45:11',
    status: 'rejected',
    source: 'api-endpoint',
    createdEvents: 0,
    ignoredEvents: 1,
    requestBody: { event: 'payment.failed', amount: 100 },
  },
  {
    id: '4',
    date: '2025-11-17 08:30:05',
    status: 'pending',
    source: 'webhook-2',
    createdEvents: 0,
    ignoredEvents: 0,
    requestBody: { event: 'user.login', userId: '789' },
  },
  {
    id: '5',
    date: '2025-11-17 07:12:33',
    status: 'accepted',
    source: 'adfdsf',
    createdEvents: 3,
    ignoredEvents: 1,
    requestBody: { event: 'product.viewed', productId: 'abc' },
  },
];

const getStatusIcon = (status: RequestStatus) => {
  switch (status) {
    case 'accepted':
      return <Check className="h-4 w-4" />;
    case 'rejected':
      return <X className="h-4 w-4" />;
    case 'pending':
      return <Clock className="h-4 w-4" />;
  }
};

const getStatusColor = (status: RequestStatus) => {
  switch (status) {
    case 'accepted':
      return 'bg-green-500/10 text-green-500 border-green-500/20';
    case 'rejected':
      return 'bg-red-500/10 text-red-500 border-red-500/20';
    case 'pending':
      return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
  }
};

export function RequestsView() {
  const [selectedRequest, setSelectedRequest] = useState<Request | null>(null);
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
          <h1 className="text-2xl font-bold">Requests</h1>
          <Info className="h-5 w-5 text-muted-foreground" />
          <Badge variant="secondary" className="rounded-full">
            {mockRequests.length}
          </Badge>
        </div>
        
        <div className="flex items-center gap-2">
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
          <span className="text-sm">Sources</span>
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
              // Simulate request activity (random heights for visualization)
              const requestCount = Math.floor(Math.random() * 5);
              const height = requestCount * 20;
              
              return (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <div className="flex-1 flex items-end w-full">
                    {requestCount > 0 && (
                      <div
                        className="w-full bg-primary rounded-t transition-all hover:bg-primary/80 cursor-pointer"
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

      {/* Requests Table */}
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
                  Request Date (GMT+5:30)
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Status
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Source
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Created Events
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Ignored Events
                </th>
              </tr>
            </thead>
            <tbody>
              {mockRequests.map((request) => (
                <tr
                  key={request.id}
                  className={cn(
                    'border-b hover:bg-muted/50 cursor-pointer transition-colors',
                    selectedRequest?.id === request.id && 'bg-muted/50'
                  )}
                  onClick={() => setSelectedRequest(request)}
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <input type="checkbox" className="rounded" />
                      <ChevronDown className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm font-mono">
                    {request.date}
                  </td>
                  <td className="py-3 px-4">
                    <div
                      className={cn(
                        'inline-flex items-center gap-2 px-3 py-1 rounded-md text-sm font-medium border',
                        getStatusColor(request.status)
                      )}
                    >
                      {getStatusIcon(request.status)}
                      <span className="capitalize">{request.status}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm">
                    {request.source}
                  </td>
                  <td className="py-3 px-4 text-sm text-center">
                    {request.createdEvents}
                  </td>
                  <td className="py-3 px-4 text-sm text-center">
                    {request.ignoredEvents}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Request Details Panel (when a request is selected) */}
      {selectedRequest && (
        <div className="rounded-lg border bg-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Request Details</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedRequest(null)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Request ID</p>
              <p className="text-sm font-mono">{selectedRequest.id}</p>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground mb-1">Timestamp</p>
              <p className="text-sm font-mono">{selectedRequest.date}</p>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground mb-1">Status</p>
              <div
                className={cn(
                  'inline-flex items-center gap-2 px-3 py-1 rounded-md text-sm font-medium border',
                  getStatusColor(selectedRequest.status)
                )}
              >
                {getStatusIcon(selectedRequest.status)}
                <span className="capitalize">{selectedRequest.status}</span>
              </div>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground mb-1">Source</p>
              <p className="text-sm">{selectedRequest.source}</p>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground mb-1">Request Body</p>
              <pre className="text-xs bg-muted p-3 rounded-md overflow-x-auto">
                {JSON.stringify(selectedRequest.requestBody, null, 2)}
              </pre>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Created Events</p>
                <p className="text-2xl font-bold text-green-500">{selectedRequest.createdEvents}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Ignored Events</p>
                <p className="text-2xl font-bold text-red-500">{selectedRequest.ignoredEvents}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
