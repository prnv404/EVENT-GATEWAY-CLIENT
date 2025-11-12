'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation } from '@apollo/client';
import { CREATE_DESTINATION, GET_DESTINATIONS } from '@/graphql/destinations';
import { useWorkspace } from '@/contexts/workspace-context';
import { Button } from '@/components/ui/Button';
import { Label } from '@/components/ui/label';

export function CreateDestinationForm() {
  const router = useRouter();
  const { appId } = useWorkspace();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    type: 'HTTP',
    url: '',
    authType: 'NONE',
    authValue: '',
  });

  const [createDestination, { loading: isSubmitting }] = useMutation(CREATE_DESTINATION, {
    refetchQueries: [
      { query: GET_DESTINATIONS, variables: { app_id: appId } },
    ],
    onCompleted: (data) => {
      console.log('Destination created:', data.create_destination);
      router.push('/dashboard/destinations');
    },
    onError: (error) => {
      console.error('Error creating destination:', error);
      alert(`Error: ${error.message}`);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!appId) {
      alert('Workspace not initialized');
      return;
    }

    // Prepare config with auth if needed
    const config: any = {};
    if (formData.authType !== 'NONE' && formData.authValue) {
      config.auth = {
        type: formData.authType,
        value: formData.authValue,
      };
    }

    await createDestination({
      variables: {
        destination: {
          app_id: appId,
          name: formData.name,
          type: formData.type,
          url: formData.url,
          description: formData.description || undefined,
          config,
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
        <Label htmlFor="name">Destination Name *</Label>
        <input
          id="name"
          type="text"
          required
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          placeholder="Analytics Service"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <p className="text-xs text-muted-foreground">
          A descriptive name for this destination
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="type">Destination Type *</Label>
        <select
          id="type"
          required
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          value={formData.type}
          onChange={(e) =>
            setFormData({
              ...formData,
              type: e.target.value,
            })
          }
        >
          <option value="HTTP">HTTP</option>
          <option value="WEBHOOK">Webhook</option>
          <option value="FUNCTION">Function</option>
          <option value="CUSTOM">Custom</option>
        </select>
        <p className="text-xs text-muted-foreground">
          The type of destination endpoint
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="url">Destination URL *</Label>
        <input
          id="url"
          type="url"
          required
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          placeholder="https://api.example.com/webhooks"
          value={formData.url}
          onChange={(e) => setFormData({ ...formData, url: e.target.value })}
        />
        <p className="text-xs text-muted-foreground">
          The endpoint URL where events will be sent
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="authType">Authentication Type</Label>
        <select
          id="authType"
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          value={formData.authType}
          onChange={(e) =>
            setFormData({ ...formData, authType: e.target.value })
          }
        >
          <option value="NONE">None</option>
          <option value="BEARER">Bearer Token</option>
          <option value="API_KEY">API Key</option>
          <option value="BASIC">Basic Auth</option>
          <option value="OAUTH2">OAuth 2.0</option>
        </select>
        <p className="text-xs text-muted-foreground">
          How to authenticate requests to this destination
        </p>
      </div>

      {formData.authType !== 'NONE' && (
        <div className="space-y-2">
          <Label htmlFor="authValue">
            {formData.authType === 'BEARER' && 'Bearer Token'}
            {formData.authType === 'API_KEY' && 'API Key'}
            {formData.authType === 'BASIC' && 'Username:Password'}
            {formData.authType === 'OAUTH2' && 'OAuth Configuration'}
          </Label>
          <input
            id="authValue"
            type="password"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            placeholder="Enter authentication credentials"
            value={formData.authValue}
            onChange={(e) =>
              setFormData({ ...formData, authValue: e.target.value })
            }
          />
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <textarea
          id="description"
          rows={4}
          className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          placeholder="Sends processed events to our analytics platform..."
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
        />
        <p className="text-xs text-muted-foreground">
          Describe the purpose of this destination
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
          {isSubmitting ? 'Creating...' : 'Create Destination'}
        </Button>
      </div>
    </form>
  );
}
