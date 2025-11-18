'use client';

import { useState, useEffect, useCallback } from 'react';
import { Copy, Trash2, Clock, Webhook, Circle, Code2, Check, Zap, Activity, RefreshCw, Plus } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '../ui/Button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import * as PlaygroundAPI from '@/lib/playground-api';

interface WebhookEvent {
  id: number;
  createdAt: string;
  method: string;
  path: string;
  headers: Record<string, string>;
  body: any;
  query: Record<string, string>;
  rawBody: string;
  ip: string;
  userAgent: string;
  contentType: string;
  contentLength: number;
}

export default function WebhookPlayground() {
  const [sessionId, setSessionId] = useState<string>('');
  const [webhookUrl, setWebhookUrl] = useState<string>('');
  const [events, setEvents] = useState<WebhookEvent[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<WebhookEvent | null>(null);
  const [copied, setCopied] = useState(false);
  const [copiedBody, setCopiedBody] = useState(false);
  const [copiedTypes, setCopiedTypes] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Initialize session on mount - reuse existing session from localStorage if valid
  useEffect(() => {
    const initSession = async () => {
      try {
        setLoading(true);
        setError(null);

        // Check if we have a stored session
        const storedSessionId = localStorage.getItem('playground_session_id');

        if (storedSessionId) {
          try {
            // Try to fetch the existing session to verify it's still valid
            const existingSession = await PlaygroundAPI.getSession(storedSessionId);

            // Check if session is expired
            const isExpired = existingSession.expiresAt && new Date(existingSession.expiresAt) < new Date();

            if (!isExpired) {
              // Session is still valid, reuse it
              setSessionId(existingSession.sessionId);
              setWebhookUrl(
                `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/playground/webhook/${existingSession.sessionId}`,
              );
              setLoading(false);
              return;
            } else {
              // Session expired, remove from localStorage
              localStorage.removeItem('playground_session_id');
            }
          } catch (err) {
            // Session not found or error, remove from localStorage and create new
            localStorage.removeItem('playground_session_id');
          }
        }

        // Create new session
        const session = await PlaygroundAPI.createSession('Webhook Test Session');
        setSessionId(session.sessionId);
        setWebhookUrl(session.url);

        // Store session ID in localStorage
        localStorage.setItem('playground_session_id', session.sessionId);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to create session');
      } finally {
        setLoading(false);
      }
    };

    initSession();
  }, []);

  // Fetch webhook logs
  const fetchLogs = useCallback(
    async (showRefreshIndicator = false) => {
      if (!sessionId) return;

      try {
        if (showRefreshIndicator) setIsRefreshing(true);
        const data = await PlaygroundAPI.getWebhookLogs(sessionId, { limit: 50 });
        setEvents(data.logs);

        // Auto-select first event if none selected
        if (!selectedEvent && data.logs.length > 0) {
          setSelectedEvent(data.logs[0]);
        }
      } catch (err) {
        console.error('Failed to fetch logs:', err);
      } finally {
        if (showRefreshIndicator) setIsRefreshing(false);
      }
    },
    [sessionId, selectedEvent],
  );

  // Poll for new webhook logs every 2 seconds
  useEffect(() => {
    if (!sessionId) return;

    // Initial fetch
    fetchLogs();

    // Set up polling
    const interval = setInterval(() => {
      fetchLogs();
    }, 2000);

    return () => clearInterval(interval);
  }, [sessionId, fetchLogs]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(webhookUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const clearEvents = async () => {
    if (!sessionId) return;

    try {
      await PlaygroundAPI.clearWebhookLogs(sessionId);
      setEvents([]);
      setSelectedEvent(null);
    } catch (err) {
      console.error('Failed to clear logs:', err);
    }
  };

  const refreshLogs = () => {
    fetchLogs(true);
  };

  const createNewSession = async () => {
    try {
      setLoading(true);
      setError(null);

      // Clear old session
      localStorage.removeItem('playground_session_id');
      setEvents([]);
      setSelectedEvent(null);

      // Create new session
      const session = await PlaygroundAPI.createSession('Webhook Test Session');
      setSessionId(session.sessionId);
      setWebhookUrl(session.url);

      // Store new session ID
      localStorage.setItem('playground_session_id', session.sessionId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create session');
    } finally {
      setLoading(false);
    }
  };

  // Generate a friendly event name from webhook data
  const getEventName = (event: WebhookEvent): string => {
    // Try to extract event name from headers
    const headers = event.headers || {};
    if (headers['x-github-event']) return `GitHub ${headers['x-github-event']}`;
    if (headers['x-slack-signature']) return 'Slack Event';
    if (headers['stripe-signature']) return 'Stripe Event';

    // Try to extract from body
    if (event.body?.type) return event.body.type;
    if (event.body?.event) return event.body.event;

    // Fallback to method + path
    return `${event.method} ${event.path}`;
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
                <CardDescription className="text-xs mt-1">
                  Test and inspect webhook payloads in real-time
                </CardDescription>
              </div>
            </div>
            <Badge variant="outline" className="text-sm font-mono">
              {events.length} events
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          {loading ? (
            <div className="flex items-center justify-center py-4">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
              <span className="ml-2 text-sm text-muted-foreground">Creating session...</span>
            </div>
          ) : error ? (
            <div className="p-4 bg-destructive/10 border border-destructive rounded-md">
              <p className="text-sm text-destructive">{error}</p>
            </div>
          ) : (
            <div className="flex gap-2">
              <div className="flex-1 px-3 py-2.5 bg-muted rounded-md font-mono text-sm border">{webhookUrl}</div>
              <Button onClick={copyToClipboard} variant="outline" size="sm" className="font-mono cursor-pointer">
                <Copy className="w-4 h-4 mr-2" />
                {copied ? 'Copied!' : 'Copy'}
              </Button>

              <Button onClick={createNewSession} variant="outline" size="sm" className="font-mono cursor-pointer">
                <Plus className="w-4 h-4 mr-2" />
                New
              </Button>
              {events.length > 0 && (
                <Button onClick={clearEvents} variant="destructive" size="sm" className="font-mono cursor-pointer">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear
                </Button>
              )}
            </div>
          )}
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
                        animation: `fadeInUp 0.3s ease-out ${index * 50}ms both`,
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
                          <span className="font-semibold text-xs truncate">{getEventName(event)}</span>
                        </div>
                        <Badge variant={getMethodVariant(event.method)} className="text-xs h-5 font-mono">
                          {event.method}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        {new Date(event.createdAt).toLocaleTimeString()}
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
                    <h2 className="text-lg font-bold">{getEventName(selectedEvent)}</h2>
                    <Badge variant={getMethodVariant(selectedEvent.method)} className="font-mono">
                      {selectedEvent.method}
                    </Badge>
                  </div>
                  <div className="text-xs text-muted-foreground font-mono">
                    {formatTimestamp(selectedEvent.createdAt)}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground font-mono mt-1">{selectedEvent.path}</p>
              </CardHeader>

              <CardContent className="flex-1 min-h-0 pt-4">
                <ScrollArea className="h-full pr-4">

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
                          variant="default"
                          size="sm"
                          className="ml-auto h-7 px-2 font-mono text-xs cursor-pointer"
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
                          variant="default"
                          size="sm"
                          className="ml-auto h-7 px-2 font-mono text-xs cursor-pointer"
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
                  {/* Headers Section */}
                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-3 pb-2 border-b">
                      <div className="w-1 h-4 bg-primary rounded-full"></div>
                      <h3 className="text-xs font-bold uppercase tracking-wider">Headers</h3>
                    </div>
                    <div className="space-y-1.5">
                      {Object.entries(selectedEvent.headers || {}).map(([key, value]) => (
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
                  {selectedEvent.query && Object.keys(selectedEvent.query).length > 0 && (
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
