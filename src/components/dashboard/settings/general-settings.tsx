'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/input';
import { Info, Plus, Truck, Trash2, Save } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export function GeneralSettings() {
  const [projectName, setProjectName] = useState('Default Project');
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [webhookNotifications, setWebhookNotifications] = useState(false);
  const [staticIPs, setStaticIPs] = useState(false);
  const [customHeaders, setCustomHeaders] = useState(false);

  return (
    <div className="space-y-8">
      {/* Project Name */}
      <div className="space-y-3">
        <label className="text-sm font-normal">Project name</label>
        <div className="flex gap-2">
          <Input
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            className="max-w-md"
          />
          <Button variant="outline" size="sm">
            <Save className="mr-2 h-4 w-4" />
            Save
          </Button>
        </div>
      </div>

      <Separator />

      {/* Custom Domain */}
      <div className="space-y-3">
        <div>
          <h3 className="text-sm font-normal mb-1">Custom domain</h3>
          <p className="text-sm text-muted-foreground">
            Receive requests on a custom URL.
          </p>
        </div>
        <Button variant="outline" size="sm">
          <Plus className="mr-2 h-4 w-4" />
          Add custom domain
        </Button>
      </div>

      <Separator />

      {/* Delivery */}
      <div className="space-y-4">
        <h3 className="text-base font-normal">Delivery</h3>

        {/* Delivery from Static IPs */}
        <div className="flex items-center justify-between p-4 rounded-lg border bg-card">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={staticIPs}
              onChange={(e) => setStaticIPs(e.target.checked)}
              className="rounded"
              disabled
            />
            <div className="flex items-center gap-2">
              <span className="text-sm">Delivery from Static IPs</span>
              <Info className="h-4 w-4 text-muted-foreground" />
            </div>
          </div>
          <Button variant="link" size="sm" className="text-blue-500">
            Contact us to enable
          </Button>
        </div>

        {/* Use custom HTTP headers prefix */}
        <div className="flex items-center gap-3 p-4 rounded-lg border bg-card">
          <input
            type="checkbox"
            checked={customHeaders}
            onChange={(e) => setCustomHeaders(e.target.checked)}
            className="rounded"
          />
          <div className="flex items-center gap-2">
            <span className="text-sm">Use custom HTTP headers prefix</span>
            <Info className="h-4 w-4 text-muted-foreground" />
          </div>
        </div>
      </div>

      <Separator />

      {/* Project Notifications */}
      <div className="space-y-4">
        <h3 className="text-base font-normal">Project notifications</h3>

        {/* Email notifications */}
        <div className="flex items-center gap-3 p-4 rounded-lg border bg-card">
          <input
            type="checkbox"
            checked={emailNotifications}
            onChange={(e) => setEmailNotifications(e.target.checked)}
            className="rounded"
          />
          <div className="flex items-center gap-2">
            <span className="text-sm">Email notifications</span>
            <Info className="h-4 w-4 text-muted-foreground" />
          </div>
        </div>

        {/* Webhook notifications */}
        <div className="flex items-center gap-3 p-4 rounded-lg border bg-card">
          <input
            type="checkbox"
            checked={webhookNotifications}
            onChange={(e) => setWebhookNotifications(e.target.checked)}
            className="rounded"
          />
          <div className="flex items-center gap-2">
            <span className="text-sm">Webhook notifications</span>
            <Info className="h-4 w-4 text-muted-foreground" />
          </div>
        </div>
      </div>

      <Separator />

      {/* Transfer Project */}
      <div className="space-y-3">
        <div>
          <h3 className="text-sm font-normal mb-1">Transfer project</h3>
          <p className="text-sm text-muted-foreground">
            Move this project and all associated data to a different organization.
          </p>
        </div>
        <Button variant="outline" size="sm">
          <Truck className="mr-2 h-4 w-4" />
          Transfer project
        </Button>
      </div>

      <Separator />

      {/* Delete Project */}
      <div className="space-y-3">
        <div>
          <h3 className="text-sm font-normal mb-1 text-red-500">Delete project</h3>
          <p className="text-sm text-muted-foreground">
            Permanently delete this project and all associated data.
          </p>
        </div>
        <Button variant="destructive" size="sm">
          <Trash2 className="mr-2 h-4 w-4" />
          Delete project
        </Button>
      </div>
    </div>
  );
}
