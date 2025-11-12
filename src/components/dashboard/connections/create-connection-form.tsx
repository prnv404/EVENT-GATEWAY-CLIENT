'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Label } from '@/components/ui/label';
import { ConnectionStatus, RetryStrategy } from '@/types/dashboard';

// Mock data - replace with actual API call
const mockSources = [
  { id: 's1', name: 'Order Webhook' },
  { id: 's2', name: 'Payment API' },
  { id: 's3', name: 'User Events' },
];

const mockDestinations = [
  { id: 'd1', name: 'Analytics Service' },
  { id: 'd2', name: 'Email Notification Service' },
  { id: 'd3', name: 'Data Warehouse' },
];

export function CreateConnectionForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    sourceId: '',
    destinationId: '',
    status: ConnectionStatus.ACTIVE,
    enableRetry: true,
    maxRetries: 3,
    retryStrategy: RetryStrategy.EXPONENTIAL,
    enableDLQ: true,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // TODO: Replace with actual API call
      console.log('Creating connection:', formData);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Redirect to connection detail page
      router.push('/dashboard/connections');
    } catch (error) {
      console.error('Error creating connection:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-lg border bg-card p-6"
    >
      <div className="space-y-2">
        <Label htmlFor="name">Connection Name *</Label>
        <input
          id="name"
          type="text"
          required
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          placeholder="Orders → Analytics"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <p className="text-xs text-muted-foreground">
          A descriptive name for this connection
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="sourceId">Source *</Label>
          <select
            id="sourceId"
            required
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            value={formData.sourceId}
            onChange={(e) =>
              setFormData({ ...formData, sourceId: e.target.value })
            }
          >
            <option value="">Select a source</option>
            {mockSources.map((source) => (
              <option key={source.id} value={source.id}>
                {source.name}
              </option>
            ))}
          </select>
          <p className="text-xs text-muted-foreground">Where events come from</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="destinationId">Destination *</Label>
          <select
            id="destinationId"
            required
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            value={formData.destinationId}
            onChange={(e) =>
              setFormData({ ...formData, destinationId: e.target.value })
            }
          >
            <option value="">Select a destination</option>
            {mockDestinations.map((destination) => (
              <option key={destination.id} value={destination.id}>
                {destination.name}
              </option>
            ))}
          </select>
          <p className="text-xs text-muted-foreground">Where events are sent</p>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <textarea
          id="description"
          rows={3}
          className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          placeholder="Routes order events to the analytics platform for processing..."
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
        />
      </div>

      <div className="space-y-4 rounded-lg bg-muted p-4">
        <h3 className="font-medium">Basic Rules Configuration</h3>
        <p className="text-sm text-muted-foreground">
          Configure advanced rules after creating the connection
        </p>

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="enableRetry"
            checked={formData.enableRetry}
            onChange={(e) =>
              setFormData({ ...formData, enableRetry: e.target.checked })
            }
            className="h-4 w-4 rounded border-gray-300"
          />
          <Label htmlFor="enableRetry" className="font-normal">
            Enable automatic retry on failure
          </Label>
        </div>

        {formData.enableRetry && (
          <div className="grid grid-cols-2 gap-4 pl-6">
            <div className="space-y-2">
              <Label htmlFor="maxRetries" className="text-sm">
                Max Retries
              </Label>
              <input
                id="maxRetries"
                type="number"
                min="1"
                max="10"
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={formData.maxRetries}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    maxRetries: parseInt(e.target.value),
                  })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="retryStrategy" className="text-sm">
                Strategy
              </Label>
              <select
                id="retryStrategy"
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={formData.retryStrategy}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    retryStrategy: e.target.value as RetryStrategy,
                  })
                }
              >
                <option value={RetryStrategy.LINEAR}>Linear</option>
                <option value={RetryStrategy.EXPONENTIAL}>Exponential</option>
                <option value={RetryStrategy.FIXED}>Fixed</option>
              </select>
            </div>
          </div>
        )}

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="enableDLQ"
            checked={formData.enableDLQ}
            onChange={(e) =>
              setFormData({ ...formData, enableDLQ: e.target.checked })
            }
            className="h-4 w-4 rounded border-gray-300"
          />
          <Label htmlFor="enableDLQ" className="font-normal">
            Enable Dead Letter Queue (DLQ) for failed events
          </Label>
        </div>
      </div>

      <div className="flex items-center justify-end space-x-4 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Creating...' : 'Create Connection'}
        </Button>
      </div>
    </form>
  );
}
