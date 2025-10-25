'use client';

import { useState, useEffect } from 'react';
import { Copy, Trash2, Clock, Webhook, Circle, Code2, Check, Zap, Activity } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '../ui/Button'
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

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
    <div className="h-screen bg-background p-6 flex flex-col relative overflow-hidden">
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:50px_50px] dark:bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)]"></div>

      {/* Header */}
      <Card className="relative z-10 mb-4 border-2 transition-all hover:shadow-lg">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg border border-primary/20">
                <Webhook className="w-6 h-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold tracking-tight flex items-center gap-2">
                  Webhook Playground
                  <Activity className="w-4 h-4 text-green-500 animate-pulse" />
                </CardTitle>
                <CardDescription className="text-xs mt-1">Test and inspect webhook payloads in real-time</CardDescription>
              </div>
            </div>
            <Badge variant="outline" className="text-sm font-mono">
              {events.length} events
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex gap-2">
            <div className="flex-1 px-3 py-2.5 bg-muted rounded-md font-mono text-sm border">
              {webhookUrl}
            </div>
            <Button onClick={copyToClipboard} variant="outline" size="sm" className="font-mono">
              <Copy className="w-4 h-4 mr-2" />
              {copied ? 'Copied!' : 'Copy'}
            </Button>
            {events.length > 0 && (
              <Button onClick={clearEvents} variant="destructive" size="sm" className="font-mono">
                <Trash2 className="w-4 h-4 mr-2" />
                Clear
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Main Content - Split Panel */}
      <div className="relative z-10 flex-1 flex gap-4 min-h-0">
        {/* Left Panel - Events List */}
        <Card className="w-80 flex flex-col border-2 transition-all hover:shadow-lg">
          <CardHeader className="pb-3 border-b">
            <CardTitle className="text-sm font-bold flex items-center gap-2">
              <span className="inline-block w-2 h-2 bg-primary rounded-full animate-pulse"></span>
              Events Log
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 p-0 min-h-0">
            <ScrollArea className="h-full">
              {events.length === 0 ? (
                <div className="p-8 text-center">
                  <div className="relative w-20 h-20 mx-auto mb-4">
                    {/* Animated circles */}
                    <div className="absolute inset-0 rounded-full border-4 border-primary/20 animate-ping"></div>
                    <div className="absolute inset-0 rounded-full border-4 border-primary/40 animate-pulse"></div>
                    <div className="absolute inset-0 bg-muted rounded-full flex items-center justify-center border-2 border-border">
                      <Webhook className="w-10 h-10 text-muted-foreground animate-pulse" />
                    </div>
                  </div>
                  <p className="text-sm font-semibold mb-1">Waiting for webhooks</p>
                  <p className="text-xs text-muted-foreground">Send a request to see it here</p>
                </div>
              ) : (
                <div className="p-2 space-y-2">
                  {events.map((event, index) => (
                    <div
                      key={event.id}
                      onClick={() => setSelectedEvent(event)}
                      className={`p-3 cursor-pointer border-2 rounded-lg transition-all hover:shadow-md ${
                        selectedEvent?.id === event.id
                          ? 'bg-accent border-primary shadow-md scale-[1.02]'
                          : 'bg-card border-border hover:border-primary/50'
                      }`}
                      style={{ 
                        animation: `fadeInUp 0.3s ease-out ${index * 50}ms both`
                      }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Circle
                            className={`w-2 h-2 fill-current ${
                              event.method === 'POST'
                                ? 'text-green-500 animate-pulse'
                                : event.method === 'GET'
                                  ? 'text-blue-500 animate-pulse'
                                  : 'text-orange-500 animate-pulse'
                            }`}
                          />
                          <span className="font-semibold text-xs truncate">{event.event}</span>
                        </div>
                        <Badge variant={getMethodVariant(event.method)} className="text-xs h-5 font-mono">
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
        <Card className="flex-1 flex flex-col border-2 transition-all hover:shadow-lg">
          {selectedEvent ? (
            <>
              <CardHeader className="pb-3 border-b">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <h2 className="text-lg font-bold">{selectedEvent.event}</h2>
                    <Badge variant={getMethodVariant(selectedEvent.method)} className="font-mono">
                      {selectedEvent.method}
                    </Badge>
                  </div>
                  <div className="text-xs text-muted-foreground font-mono">
                    {formatTimestamp(selectedEvent.timestamp)}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground font-mono mt-1">{selectedEvent.path}</p>
              </CardHeader>

              <CardContent className="flex-1 min-h-0 pt-4">
                <ScrollArea className="h-full pr-4">
                  {/* Headers Section */}
                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-3 pb-2 border-b">
                      <div className="w-1 h-4 bg-primary rounded-full"></div>
                      <h3 className="text-xs font-bold uppercase tracking-wider">Headers</h3>
                    </div>
                    <div className="space-y-1.5">
                      {Object.entries(selectedEvent.headers).map(([key, value]) => (
                        <div
                          key={key}
                          className="grid grid-cols-3 gap-4 p-2.5 bg-muted/50 border rounded-lg hover:bg-muted transition-colors"
                        >
                          <div className="text-xs font-semibold">{key}</div>
                          <div className="col-span-2 text-xs font-mono text-muted-foreground break-all">{value}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Query Parameters Section */}
                  {Object.keys(selectedEvent.query).length > 0 && (
                    <div className="mb-6">
                      <div className="flex items-center gap-3 mb-3 pb-2 border-b">
                        <div className="w-1 h-4 bg-primary rounded-full"></div>
                        <h3 className="text-xs font-bold uppercase tracking-wider">Query Parameters</h3>
                      </div>
                      <div className="space-y-1.5">
                        {Object.entries(selectedEvent.query).map(([key, value]) => (
                          <div
                            key={key}
                            className="grid grid-cols-3 gap-4 p-2.5 bg-muted/50 border rounded-lg hover:bg-muted transition-colors"
                          >
                            <div className="text-xs font-semibold">{key}</div>
                            <div className="col-span-2 text-xs font-mono text-muted-foreground break-all">{value}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Body Section */}
                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-3 pb-2 border-b">
                      <div className="w-1 h-4 bg-primary rounded-full"></div>
                      <h3 className="text-xs font-bold uppercase tracking-wider">Request Body</h3>
                      {selectedEvent.body && (
                        <Button
                          onClick={() => {
                            navigator.clipboard.writeText(JSON.stringify(selectedEvent.body, null, 2));
                            setCopiedBody(true);
                            setTimeout(() => setCopiedBody(false), 2000);
                          }}
                          variant="ghost"
                          size="sm"
                          className="ml-auto h-7 px-2 font-mono text-xs"
                        >
                          {copiedBody ? <Check className="w-3 h-3 mr-1" /> : <Copy className="w-3 h-3 mr-1" />}
                          {copiedBody ? 'Copied' : 'Copy'}
                        </Button>
                      )}
                    </div>
                    {selectedEvent.body ? (
                      <div className="border-2 rounded-lg bg-muted/30 overflow-hidden">
                        <pre className="p-4 text-xs font-mono overflow-x-auto">
                          {JSON.stringify(selectedEvent.body, null, 2)}
                        </pre>
                      </div>
                    ) : (
                      <div className="p-8 text-center text-sm text-muted-foreground border-2 border-dashed rounded-lg bg-muted/30">
                        No body content
                      </div>
                    )}
                  </div>

                  {/* TypeScript Types Section */}
                  {selectedEvent.body && (
                    <div className="mb-4">
                      <div className="flex items-center gap-3 mb-3 pb-2 border-b">
                        <div className="w-1 h-4 bg-primary rounded-full"></div>
                        <h3 className="text-xs font-bold uppercase tracking-wider">TypeScript Interface</h3>
                        <Button
                          onClick={copyTypes}
                          variant="ghost"
                          size="sm"
                          className="ml-auto h-7 px-2 font-mono text-xs"
                        >
                          {copiedTypes ? <Check className="w-3 h-3 mr-1" /> : <Code2 className="w-3 h-3 mr-1" />}
                          {copiedTypes ? 'Copied' : 'Copy'}
                        </Button>
                      </div>
                      <div className="border-2 rounded-lg bg-slate-950 dark:bg-slate-900 overflow-hidden">
                        <pre className="p-4 text-xs font-mono overflow-x-auto text-emerald-400">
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
                <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-4 border-2">
                  <Webhook className="w-12 h-12 text-muted-foreground" />
                </div>
                <p className="text-lg font-semibold mb-2">No Event Selected</p>
                <p className="text-sm text-muted-foreground">Select an event from the left panel to view details</p>
              </div>
            </div>
          )}
        </Card>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}