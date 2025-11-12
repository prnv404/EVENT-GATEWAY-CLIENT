'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation } from '@apollo/client';
import { CREATE_SOURCE, GET_SOURCES } from '@/graphql/sources';
import { useWorkspace } from '@/contexts/workspace-context';
import { Button } from '@/components/ui/Button';
import { Label } from '@/components/ui/label';

export function CreateSourceForm() {
  const router = useRouter();
  const { appId } = useWorkspace();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    type: 'WEBHOOK',
    url: '',
  });

  const [createSource, { loading: isSubmitting }] = useMutation(CREATE_SOURCE, {
    refetchQueries: [
      { query: GET_SOURCES, variables: { app_id: appId } },
    ],
    onCompleted: (data) => {
      console.log('Source created:', data.create_source);
      router.push('/dashboard/sources');
    },
    onError: (error) => {
      console.error('Error creating source:', error);
      alert(`Error: ${error.message}`);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!appId) {
      alert('Workspace not initialized');
      return;
    }

    await createSource({
      variables: {
        source: {
          app_id: appId,
          name: formData.name,
          type: formData.type,
          url: formData.url || undefined,
          config: {},
        },
      },
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-lg border bg-card p-6"
    >
      <div className="space-y-2">
        <Label htmlFor="name">Source Name *</Label>
        <input
          id="name"
          type="text"
          required
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          placeholder="Order Webhook"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <p className="text-xs text-muted-foreground">
          A descriptive name for this event source
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="type">Source Type *</Label>
        <select
          id="type"
          required
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          value={formData.type}
          onChange={(e) =>
            setFormData({ ...formData, type: e.target.value })
          }
        >
          <option value="WEBHOOK">Webhook</option>
          <option value="API">API</option>
          <option value="SCHEDULED">Scheduled</option>
          <option value="CUSTOM">Custom</option>
        </select>
        <p className="text-xs text-muted-foreground">
          How events will be received
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <textarea
          id="description"
          rows={4}
          className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          placeholder="Receives order creation and update events from the e-commerce platform..."
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
        />
        <p className="text-xs text-muted-foreground">
          Describe what events this source will receive
        </p>
      </div>

      <div className="rounded-lg bg-muted p-4">
        <p className="text-sm font-medium mb-1">Next Steps</p>
        <p className="text-sm text-muted-foreground">
          After creating this source, you'll receive a unique webhook URL that you
          can use to send events to HakunaHook.
        </p>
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
          {isSubmitting ? 'Creating...' : 'Create Source'}
        </Button>
      </div>
    </form>
  );
}
