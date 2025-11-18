'use client';

import { useState } from 'react';
import {
  RetryStrategy,
  TransformationType,
  FilterOperator,
  ConnectionRules,
} from '@/types/dashboard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/Button';
import {
  RotateCw,
  AlertTriangle,
  Zap,
  Filter,
  Timer,
  Save,
  Plus,
} from 'lucide-react';

// Mock initial data
const mockRules: ConnectionRules = {
  retry: {
    enabled: true,
    maxAttempts: 3,
    strategy: RetryStrategy.EXPONENTIAL,
    backoffRate: 2,
    timeout: 5000,
  },
  dlq: {
    enabled: true,
    maxRetries: 3,
  },
  transform: {
    enabled: false,
    type: TransformationType.JAVASCRIPT,
    code: '',
  },
  filter: {
    enabled: false,
    conditions: [],
    matchAll: true,
  },
  rateLimit: {
    enabled: false,
    requestsPerSecond: 10,
  },
};

export function ConnectionRulesConfig({
  connectionId,
}: {
  connectionId: string;
}) {
  const [rules, setRules] = useState<ConnectionRules>(mockRules);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      // TODO: API call to save rules
      console.log('Saving rules:', rules);
      await new Promise((resolve) => setTimeout(resolve, 1000));
    } catch (error) {
      console.error('Error saving rules:', error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="rounded-lg border bg-card">
      <div className="p-6 border-b">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Connection Rules</h2>
            <p className="text-sm text-muted-foreground">
              Configure retry, DLQ, transformations, and filters
            </p>
          </div>
          <Button onClick={handleSave} disabled={isSaving}>
            <Save className="mr-2 h-4 w-4" />
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>

      <div className="p-6">
        <Tabs defaultValue="retry" className="space-y-4">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="retry">
              <RotateCw className="mr-2 h-4 w-4 cursor-pointer" />
              Retry
            </TabsTrigger>
            <TabsTrigger value="dlq">
              <AlertTriangle className="mr-2 h-4 w-4 cursor-pointer" />
              DLQ
            </TabsTrigger>
            <TabsTrigger value="transform">
              <Zap className="mr-2 h-4 w-4" />
              Transform
            </TabsTrigger>
            <TabsTrigger value="filter">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </TabsTrigger>
            <TabsTrigger value="rateLimit">
              <Timer className="mr-2 h-4 w-4" />
              Rate Limit
            </TabsTrigger>
          </TabsList>

          {/* Retry Rules */}
          <TabsContent value="retry" className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="retry-enabled"
                  checked={rules.retry.enabled}
                  onChange={(e) =>
                    setRules({
                      ...rules,
                      retry: { ...rules.retry, enabled: e.target.checked },
                    })
                  }
                  className="h-4 w-4 rounded border-gray-300"
                />
                <Label htmlFor="retry-enabled" className="font-medium">
                  Enable Retry Logic
                </Label>
              </div>

              {rules.retry.enabled && (
                <div className="space-y-4 pl-6">
                  <div className="space-y-2">
                    <Label htmlFor="max-attempts">Maximum Attempts</Label>
                    <input
                      id="max-attempts"
                      type="number"
                      min="1"
                      max="10"
                      value={rules.retry.maxAttempts}
                      onChange={(e) =>
                        setRules({
                          ...rules,
                          retry: {
                            ...rules.retry,
                            maxAttempts: parseInt(e.target.value),
                          },
                        })
                      }
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    />
                    <p className="text-xs text-muted-foreground">
                      Number of retry attempts before marking as failed
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="retry-strategy">Retry Strategy</Label>
                    <select
                      id="retry-strategy"
                      value={rules.retry.strategy}
                      onChange={(e) =>
                        setRules({
                          ...rules,
                          retry: {
                            ...rules.retry,
                            strategy: e.target.value as RetryStrategy,
                          },
                        })
                      }
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    >
                      <option value={RetryStrategy.LINEAR}>
                        Linear - Same interval between retries
                      </option>
                      <option value={RetryStrategy.EXPONENTIAL}>
                        Exponential - Increasing backoff
                      </option>
                      <option value={RetryStrategy.FIXED}>
                        Fixed - Constant interval
                      </option>
                    </select>
                  </div>

                  {rules.retry.strategy === RetryStrategy.EXPONENTIAL && (
                    <div className="space-y-2">
                      <Label htmlFor="backoff-rate">Backoff Rate</Label>
                      <input
                        id="backoff-rate"
                        type="number"
                        min="1"
                        step="0.5"
                        value={rules.retry.backoffRate || 2}
                        onChange={(e) =>
                          setRules({
                            ...rules,
                            retry: {
                              ...rules.retry,
                              backoffRate: parseFloat(e.target.value),
                            },
                          })
                        }
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                      />
                      <p className="text-xs text-muted-foreground">
                        Multiplier for exponential backoff (e.g., 2 = double each
                        time)
                      </p>
                    </div>
                  )}

                  {(rules.retry.strategy === RetryStrategy.LINEAR ||
                    rules.retry.strategy === RetryStrategy.FIXED) && (
                    <div className="space-y-2">
                      <Label htmlFor="interval">Interval (ms)</Label>
                      <input
                        id="interval"
                        type="number"
                        min="100"
                        step="100"
                        value={rules.retry.intervalMs || 1000}
                        onChange={(e) =>
                          setRules({
                            ...rules,
                            retry: {
                              ...rules.retry,
                              intervalMs: parseInt(e.target.value),
                            },
                          })
                        }
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                      />
                      <p className="text-xs text-muted-foreground">
                        Time to wait between retries in milliseconds
                      </p>
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="timeout">Request Timeout (ms)</Label>
                    <input
                      id="timeout"
                      type="number"
                      min="1000"
                      step="1000"
                      value={rules.retry.timeout || 5000}
                      onChange={(e) =>
                        setRules({
                          ...rules,
                          retry: {
                            ...rules.retry,
                            timeout: parseInt(e.target.value),
                          },
                        })
                      }
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    />
                    <p className="text-xs text-muted-foreground">
                      Maximum time to wait for a response
                    </p>
                  </div>
                </div>
              )}
            </div>
          </TabsContent>

          {/* DLQ Rules */}
          <TabsContent value="dlq" className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="dlq-enabled"
                  checked={rules.dlq.enabled}
                  onChange={(e) =>
                    setRules({
                      ...rules,
                      dlq: { ...rules.dlq, enabled: e.target.checked },
                    })
                  }
                  className="h-4 w-4 rounded border-gray-300"
                />
                <Label htmlFor="dlq-enabled" className="font-medium">
                  Enable Dead Letter Queue
                </Label>
              </div>

              {rules.dlq.enabled && (
                <div className="space-y-4 pl-6">
                  <div className="rounded-lg bg-muted p-4">
                    <p className="text-sm text-muted-foreground">
                      Failed events will be moved to a dead letter queue after
                      exhausting retry attempts. This allows you to inspect and
                      manually reprocess failed events.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dlq-max-retries">
                      Move to DLQ after retries
                    </Label>
                    <input
                      id="dlq-max-retries"
                      type="number"
                      min="0"
                      max="10"
                      value={rules.dlq.maxRetries || 3}
                      onChange={(e) =>
                        setRules({
                          ...rules,
                          dlq: {
                            ...rules.dlq,
                            maxRetries: parseInt(e.target.value),
                          },
                        })
                      }
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    />
                    <p className="text-xs text-muted-foreground">
                      Number of retry attempts before moving to DLQ
                    </p>
                  </div>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Transform Rules */}
          <TabsContent value="transform" className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="transform-enabled"
                  checked={rules.transform?.enabled}
                  onChange={(e) =>
                    setRules({
                      ...rules,
                      transform: {
                        ...rules.transform!,
                        enabled: e.target.checked,
                      },
                    })
                  }
                  className="h-4 w-4 rounded border-gray-300"
                />
                <Label htmlFor="transform-enabled" className="font-medium">
                  Enable Transformation
                </Label>
              </div>

              {rules.transform?.enabled && (
                <div className="space-y-4 pl-6">
                  <div className="space-y-2">
                    <Label htmlFor="transform-type">Transformation Type</Label>
                    <select
                      id="transform-type"
                      value={rules.transform.type}
                      onChange={(e) =>
                        setRules({
                          ...rules,
                          transform: {
                            ...rules.transform!,
                            type: e.target.value as TransformationType,
                          },
                        })
                      }
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    >
                      <option value={TransformationType.JAVASCRIPT}>
                        JavaScript
                      </option>
                      <option value={TransformationType.JSONATA}>
                        JSONata
                      </option>
                      <option value={TransformationType.TEMPLATE}>
                        Template
                      </option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="transform-code">Transformation Code</Label>
                    <textarea
                      id="transform-code"
                      rows={10}
                      value={rules.transform.code || ''}
                      onChange={(e) =>
                        setRules({
                          ...rules,
                          transform: {
                            ...rules.transform!,
                            code: e.target.value,
                          },
                        })
                      }
                      placeholder={
                        rules.transform.type === TransformationType.JAVASCRIPT
                          ? '// Transform the payload\nreturn {\n  ...payload,\n  timestamp: Date.now(),\n  processed: true\n};'
                          : 'Enter your transformation code...'
                      }
                      className="flex min-h-[200px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm font-mono"
                    />
                    <p className="text-xs text-muted-foreground">
                      {rules.transform.type === TransformationType.JAVASCRIPT &&
                        "JavaScript code that transforms the payload. Use 'payload' to access the event data."}
                      {rules.transform.type === TransformationType.JSONATA &&
                        'JSONata expression to transform the payload'}
                      {rules.transform.type === TransformationType.TEMPLATE &&
                        'Template string with variable substitution'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Filter Rules */}
          <TabsContent value="filter" className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="filter-enabled"
                  checked={rules.filter?.enabled}
                  onChange={(e) =>
                    setRules({
                      ...rules,
                      filter: {
                        ...rules.filter!,
                        enabled: e.target.checked,
                      },
                    })
                  }
                  className="h-4 w-4 rounded border-gray-300"
                />
                <Label htmlFor="filter-enabled" className="font-medium">
                  Enable Filtering
                </Label>
              </div>

              {rules.filter?.enabled && (
                <div className="space-y-4 pl-6">
                  <div className="rounded-lg bg-muted p-4">
                    <p className="text-sm text-muted-foreground">
                      Only events matching the filter conditions will be
                      processed and sent to the destination.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label>Match Logic</Label>
                    <div className="flex items-center space-x-4">
                      <label className="flex items-center space-x-2">
                        <input
                          type="radio"
                          name="match-logic"
                          checked={rules.filter.matchAll === true}
                          onChange={() =>
                            setRules({
                              ...rules,
                              filter: { ...rules.filter!, matchAll: true },
                            })
                          }
                          className="h-4 w-4"
                        />
                        <span className="text-sm">Match ALL conditions</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input
                          type="radio"
                          name="match-logic"
                          checked={rules.filter.matchAll === false}
                          onChange={() =>
                            setRules({
                              ...rules,
                              filter: { ...rules.filter!, matchAll: false },
                            })
                          }
                          className="h-4 w-4"
                        />
                        <span className="text-sm">Match ANY condition</span>
                      </label>
                    </div>
                  </div>

                  <Button variant="outline" size="sm">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Filter Condition
                  </Button>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Rate Limit Rules */}
          <TabsContent value="rateLimit" className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="rateLimit-enabled"
                  checked={rules.rateLimit?.enabled}
                  onChange={(e) =>
                    setRules({
                      ...rules,
                      rateLimit: {
                        ...rules.rateLimit!,
                        enabled: e.target.checked,
                      },
                    })
                  }
                  className="h-4 w-4 rounded border-gray-300"
                />
                <Label htmlFor="rateLimit-enabled" className="font-medium">
                  Enable Rate Limiting
                </Label>
              </div>

              {rules.rateLimit?.enabled && (
                <div className="space-y-4 pl-6">
                  <div className="rounded-lg bg-muted p-4">
                    <p className="text-sm text-muted-foreground">
                      Control the rate at which events are sent to prevent
                      overwhelming the destination.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="requests-per-second">
                      Requests Per Second
                    </Label>
                    <input
                      id="requests-per-second"
                      type="number"
                      min="1"
                      value={rules.rateLimit.requestsPerSecond || 10}
                      onChange={(e) =>
                        setRules({
                          ...rules,
                          rateLimit: {
                            ...rules.rateLimit!,
                            requestsPerSecond: parseInt(e.target.value),
                          },
                        })
                      }
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="requests-per-minute">
                      Requests Per Minute
                    </Label>
                    <input
                      id="requests-per-minute"
                      type="number"
                      min="1"
                      value={rules.rateLimit.requestsPerMinute || ''}
                      onChange={(e) =>
                        setRules({
                          ...rules,
                          rateLimit: {
                            ...rules.rateLimit!,
                            requestsPerMinute: parseInt(e.target.value),
                          },
                        })
                      }
                      placeholder="Optional"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="burst-size">Burst Size</Label>
                    <input
                      id="burst-size"
                      type="number"
                      min="1"
                      value={rules.rateLimit.burstSize || ''}
                      onChange={(e) =>
                        setRules({
                          ...rules,
                          rateLimit: {
                            ...rules.rateLimit!,
                            burstSize: parseInt(e.target.value),
                          },
                        })
                      }
                      placeholder="Optional"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    />
                    <p className="text-xs text-muted-foreground">
                      Maximum number of requests allowed in a burst
                    </p>
                  </div>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
