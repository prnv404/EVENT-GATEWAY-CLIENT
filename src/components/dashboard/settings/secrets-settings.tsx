'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Copy, MoreHorizontal, ExternalLink } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export function SecretsSettings() {
  const [apiKey] = useState('4gv***********************************************');
  const [signingSecret] = useState('3a0***********************************************');

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
  };

  return (
    <div className="space-y-8 max-w-3xl">
      {/* API Key */}
      <div className="space-y-4">
        <div>
          <h3 className="text-base font-normal mb-2">API Key</h3>
          <p className="text-sm text-muted-foreground">
            Use your API Key to query the Hookdeck Admin API.
          </p>
        </div>

        {/* API Key Display */}
        <div className="flex items-center gap-2 p-4 rounded-lg border bg-card">
          <code className="flex-1 text-sm font-mono">{apiKey}</code>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => copyToClipboard(apiKey)}
          >
            <Copy className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>

        {/* Learn More Link */}
        <a
          href="#"
          className="inline-flex items-center gap-2 text-sm text-blue-500 hover:text-blue-600 transition-colors"
        >
          Learn more about the API
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>

      <Separator />

      {/* Signing Secret */}
      <div className="space-y-4">
        <div>
          <h3 className="text-base font-normal mb-2">Signing Secret</h3>
          <p className="text-sm text-muted-foreground">
            Use your signing secret to verify Hookdeck's signature.
          </p>
        </div>

        {/* Signing Secret Display */}
        <div className="flex items-center gap-2 p-4 rounded-lg border bg-card">
          <code className="flex-1 text-sm font-mono">{signingSecret}</code>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => copyToClipboard(signingSecret)}
          >
            <Copy className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>

        {/* Learn More Link */}
        <a
          href="#"
          className="inline-flex items-center gap-2 text-sm text-blue-500 hover:text-blue-600 transition-colors"
        >
          Learn more about signature verification
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
