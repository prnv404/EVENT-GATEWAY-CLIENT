'use client';

import { useState, useEffect } from 'react';
import { Copy, Trash2, Clock, Webhook, Circle, Code2, Check } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '../ui/Button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

interface WebhookEvent {
  id: number;
  timestamp: string;
  method: string;
  path: string;
  headers: Record<string, string>;
  body: any;
  query: Record<string, string>;
  event: string;
}

export default function WebhookPlayground() {
  const [webhookUrl, setWebhookUrl] = useState<string>('');
  const [events, setEvents] = useState<WebhookEvent[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<WebhookEvent | null>(null);
  const [copied, setCopied] = useState(false);
  const [copiedBody, setCopiedBody] = useState(false);
  const [copiedTypes, setCopiedTypes] = useState(false);

  useEffect(() => {
    // Generate a unique webhook URL
    const uniqueId = Math.random().toString(36).substring(2, 15);
    const url = `https://webhook.site/${uniqueId}`;
    setWebhookUrl(url);

    // Simulate incoming webhook events for demo purposes
    const simulateWebhook = () => {
      const sampleEvents = [
        {
          method: 'POST',
          path: '/webhook',
          headers: {
            'Content-Type': 'application/json',
            'User-Agent': 'GitHub-Hookshot/abc123',
            'X-GitHub-Event': 'push',
            'X-Hub-Signature': 'sha256=7d38cdd689735b008b3c702edd92eea23791c5f6',
          },
          body: {
            ref: 'refs/heads/main',
            repository: {
              name: 'my-repo',
              full_name: 'user/my-repo',
              url: 'https://github.com/user/my-repo',
            },
            pusher: { name: 'johndoe', email: 'john@example.com' },
            commits: [
              {
                id: 'abc123def456',
                message: 'Update README.md',
                author: { name: 'johndoe', email: 'john@example.com' },
              },
            ],
          },
          query: {},
          event: 'GitHub Push',
        },
        {
          method: 'POST',
          path: '/webhook',
          headers: {
            'Content-Type': 'application/json',
            'User-Agent': 'Stripe/1.0',
            'Stripe-Signature': 't=1234567890,v1=5257a869e7ecebeda32affa62cdca3fa51cad7e77a0e56ff536d0ce8e108d8bd',
          },
          body: {
            id: 'evt_1234567890',
            type: 'payment_intent.succeeded',
            data: {
              object: {
                id: 'pi_123456',
                amount: 2000,
                currency: 'usd',
                status: 'succeeded',
                customer: 'cus_abc123',
              },
            },
          },
          query: {},
          event: 'Stripe Payment',
        },
        {
          method: 'POST',
          path: '/webhook',
          headers: {
            'Content-Type': 'application/json',
            'User-Agent': 'Slack/1.0',
            'X-Slack-Request-Timestamp': '1531420618',
            'X-Slack-Signature': 'v0=a2114d57b48eac39b9ad189dd8316235a7b4a8d21a10bd27519666489c69b503',
          },
          body: {
            type: 'message',
            channel: 'C1234567890',
            user: 'U1234567890',
            text: 'Hello from Slack!',
            ts: '1531420618.000200',
          },
          query: {},
          event: 'Slack Message',
        },
        {
          method: 'GET',
          path: '/webhook/verify',
          headers: {
            'User-Agent': 'Mozilla/5.0',
            Accept: 'text/html',
            'Accept-Language': 'en-US,en;q=0.9',
          },
          body: null,
          query: { token: 'verify_123', challenge: 'abc123xyz789' },
          event: 'Verification Request',
        },
      ];

      const randomEvent = sampleEvents[Math.floor(Math.random() * sampleEvents.length)];
      const newEvent = {
        id: Date.now() + Math.random(),
        timestamp: new Date().toISOString(),
        ...randomEvent,
      };

      setEvents((prev) => [newEvent as WebhookEvent, ...prev]);
      if (!selectedEvent) {
        setSelectedEvent(newEvent);
      }
    };

    // Simulate first event after 2 seconds
    const timeout1 = setTimeout(simulateWebhook, 2000);
    const timeout2 = setTimeout(simulateWebhook, 5000);
    const timeout3 = setTimeout(simulateWebhook, 8000);

    return () => {
      clearTimeout(timeout1);
      clearTimeout(timeout2);
      clearTimeout(timeout3);
    };
  }, []);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(webhookUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const clearEvents = () => {
    setEvents([]);
    setSelectedEvent(null);
  };

  const formatTimestamp = (timestamp: string): string => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  const getMethodVariant = (method: string): 'default' | 'secondary' | 'destructive' | 'outline' => {
    const variants: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
      GET: 'default',
      POST: 'default',
      PUT: 'secondary',
      DELETE: 'destructive',
      PATCH: 'outline',
    };
    return variants[method] || 'default';
  };

  // Generate TypeScript types from JSON object
  const generateTypeScript = (obj: any, interfaceName: string = 'WebhookPayload'): string => {
    const generateType = (value: any, indent: number = 1): string => {
      const indentStr = '  '.repeat(indent);

      if (value === null) return 'null';
      if (Array.isArray(value)) {
        if (value.length === 0) return 'any[]';
        return `${generateType(value[0], indent)}[]`;
      }
      if (typeof value === 'object') {
        const entries = Object.entries(value).map(([key, val]) => {
          const type = generateType(val, indent + 1);
          return `${indentStr}${key}: ${type};`;
        });
        return `{\n${entries.join('\n')}\n${'  '.repeat(indent - 1)}}`;
      }
      if (typeof value === 'string') return 'string';
      if (typeof value === 'number') return 'number';
      if (typeof value === 'boolean') return 'boolean';
      return 'any';
    };

    return `interface ${interfaceName} ${generateType(obj, 1)}`;
  };

  const copyTypes = () => {
    if (selectedEvent?.body) {
      const types = generateTypeScript(selectedEvent.body);
      navigator.clipboard.writeText(types);
      setCopiedTypes(true);
      setTimeout(() => setCopiedTypes(false), 2000);
    }
  };

  return (
    <div className="h-screen bg-background p-6 flex flex-col">
      {/* Header */}
      <Card className="mb-4">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Webhook className="w-5 h-5" />
                Webhook Playground
              </CardTitle>
              <CardDescription className="text-xs mt-1">Test and inspect webhook payloads</CardDescription>
            </div>
            <Badge variant="outline" className="text-sm">
              {events.length} events
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex gap-2">
            <div className="flex-1 px-3 py-2 bg-muted rounded-md font-mono text-sm">{webhookUrl}</div>
            <Button onClick={copyToClipboard} variant="outline" size="sm">
              <Copy className="w-4 h-4 mr-2" />
              {copied ? 'Copied!' : 'Copy'}
            </Button>
            {events.length > 0 && (
              <Button onClick={clearEvents} variant="destructive" size="sm">
                <Trash2 className="w-4 h-4 mr-2" />
                Clear
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Main Content - Split Panel */}
      <div className="flex-1 flex gap-4 min-h-0">
        {/* Left Panel - Events List */}
        <Card className="w-72 flex flex-col">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Events</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 p-0 min-h-0">
            <ScrollArea className="h-full">
              {events.length === 0 ? (
                <div className="p-6 text-center">
                  <div className="relative w-16 h-16 mx-auto mb-4">
                    {/* Animated circles */}
                    <div className="absolute inset-0 rounded-full border-4 border-primary/20 animate-ping"></div>
                    <div className="absolute inset-0 rounded-full border-4 border-primary/40 animate-pulse"></div>
                    <div className="absolute inset-0 bg-muted rounded-full flex items-center justify-center">
                      <Webhook className="w-8 h-8 text-muted-foreground animate-pulse" />
                    </div>
                  </div>
                  <p className="text-sm font-medium mb-1">Waiting for webhooks</p>
                  <p className="text-xs text-muted-foreground">Send a request to see it here</p>
                </div>
              ) : (
                <div className="divide-y">
                  {events.map((event) => (
                    <div
                      key={event.id}
                      onClick={() => setSelectedEvent(event)}
                      className={`p-3 cursor-pointer hover:bg-muted/50 transition-colors ${
                        selectedEvent?.id === event.id ? 'bg-muted border-l-2 border-primary' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <Circle
                            className={`w-2 h-2 fill-current ${
                              event.method === 'POST'
                                ? 'text-green-500'
                                : event.method === 'GET'
                                  ? 'text-blue-500'
                                  : 'text-gray-500'
                            }`}
                          />
                          <span className="font-medium text-xs truncate">{event.event}</span>
                        </div>
                        <Badge variant={getMethodVariant(event.method)} className="text-xs h-5">
                          {event.method}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        {new Date(event.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Right Panel - Event Details */}
        <Card className="flex-1 flex flex-col">
          {selectedEvent ? (
            <>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      {selectedEvent.event}
                      <Badge variant={getMethodVariant(selectedEvent.method)}>{selectedEvent.method}</Badge>
                    </CardTitle>
                    <CardDescription className="font-mono text-xs mt-1">{selectedEvent.path}</CardDescription>
                  </div>
                  <div className="text-xs text-muted-foreground">{formatTimestamp(selectedEvent.timestamp)}</div>
                </div>
              </CardHeader>
              <CardContent className="flex-1 min-h-0 pt-0">
                <ScrollArea className="h-full pr-4">
                  {/* Headers Section */}
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="h-px flex-1 bg-border"></div>
                      <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Headers</h3>
                      <div className="h-px flex-1 bg-border"></div>
                    </div>
                    <div className="space-y-2">
                      {Object.entries(selectedEvent.headers).map(([key, value]) => (
                        <div
                          key={key}
                          className="grid grid-cols-3 gap-4 p-2 rounded-md hover:bg-muted/50 transition-colors"
                        >
                          <div className="text-xs font-semibold text-foreground">{key}</div>
                          <div className="col-span-2 text-xs font-mono text-muted-foreground break-all">{value}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Query Parameters Section */}
                  {Object.keys(selectedEvent.query).length > 0 && (
                    <div className="mb-6">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="h-px flex-1 bg-border"></div>
                        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                          Query Parameters
                        </h3>
                        <div className="h-px flex-1 bg-border"></div>
                      </div>
                      <div className="space-y-2">
                        {Object.entries(selectedEvent.query).map(([key, value]) => (
                          <div
                            key={key}
                            className="grid grid-cols-3 gap-4 p-2 rounded-md hover:bg-muted/50 transition-colors"
                          >
                            <div className="text-xs font-semibold text-foreground">{key}</div>
                            <div className="col-span-2 text-xs font-mono text-muted-foreground break-all">{value}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Body Section */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="h-px flex-1 bg-border"></div>
                      <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Body</h3>
                      {selectedEvent.body && (
                        <Button
                          onClick={() => {
                            navigator.clipboard.writeText(JSON.stringify(selectedEvent.body, null, 2));
                            setCopiedBody(true);
                            setTimeout(() => setCopiedBody(false), 2000);
                          }}
                          variant="ghost"
                          size="sm"
                          className="h-6 px-2"
                        >
                          {copiedBody ? <Check className="w-3 h-3 mr-1" /> : <Copy className="w-3 h-3 mr-1" />}
                          <span className="text-xs">Copy</span>
                        </Button>
                      )}
                      <div className="h-px flex-1 bg-border"></div>
                    </div>
                    {selectedEvent.body ? (
                      <div className="border rounded-md bg-muted/30">
                        <pre className="p-4 text-xs font-mono overflow-x-auto">
                          {JSON.stringify(selectedEvent.body, null, 2)}
                        </pre>
                      </div>
                    ) : (
                      <div className="p-8 text-center text-sm text-muted-foreground border rounded-md bg-muted/30">
                        No body content
                      </div>
                    )}
                  </div>

                  {/* TypeScript Types Section */}
                  {selectedEvent.body && (
                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="h-px flex-1 bg-border"></div>
                        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                          TypeScript Interface
                        </h3>
                        <Button onClick={copyTypes} variant="ghost" size="sm" className="h-6 px-2">
                          {copiedTypes ? <Check className="w-3 h-3 mr-1" /> : <Code2 className="w-3 h-3 mr-1" />}
                          <span className="text-xs">Copy</span>
                        </Button>
                        <div className="h-px flex-1 bg-border"></div>
                      </div>
                      <div className="border rounded-md bg-slate-950">
                        <pre className="p-4 text-xs font-mono overflow-x-auto text-green-400">
                          {generateTypeScript(selectedEvent.body)}
                        </pre>
                      </div>
                    </div>
                  )}
                </ScrollArea>
              </CardContent>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Webhook className="w-10 h-10 text-muted-foreground" />
                </div>
                <p className="text-lg font-semibold mb-2">No Event Selected</p>
                <p className="text-sm text-muted-foreground">Select an event from the left to view details</p>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
