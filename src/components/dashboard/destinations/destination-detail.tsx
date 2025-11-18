'use client';

import { useQuery, useMutation } from '@apollo/client';
import { GET_DESTINATION, DELETE_DESTINATION } from '@/graphql/destinations';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  Edit, 
  Trash2, 
  Copy, 
  ExternalLink,
  Check,
  AlertCircle
} from 'lucide-react';
import { useState } from 'react';
import { Separator } from '@/components/ui/separator';

interface DestinationDetailProps {
  destinationId: number;
}

export function DestinationDetail({ destinationId }: DestinationDetailProps) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);

  const { data, loading, error } = useQuery(GET_DESTINATION, {
    variables: { id: destinationId },
  });

  const [deleteDestination, { loading: deleting }] = useMutation(DELETE_DESTINATION, {
    onCompleted: () => {
      router.push('/dashboard/destinations');
    },
  });

  const destination = data?.destination;

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this destination? This action cannot be undone.')) {
      await deleteDestination({ variables: { id: destinationId } });
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-muted-foreground">Loading destination...</div>
      </div>
    );
  }

  if (error || !destination) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <AlertCircle className="h-12 w-12 text-destructive" />
        <div className="text-center">
          <h2 className="text-lg font-semibold">Destination not found</h2>
          <p className="text-sm text-muted-foreground">
            {error?.message || 'The destination you are looking for does not exist.'}
          </p>
        </div>
        <Button onClick={() => router.push('/dashboard/destinations')}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Destinations
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push('/dashboard/destinations')}
              className="cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <h1 className="text-3xl font-bold tracking-tight">{destination.name}</h1>
          </div>
          {destination.description && (
            <p className="text-muted-foreground ml-12">{destination.description}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push(`/dashboard/destinations/${destinationId}/edit`)}
            className="cursor-pointer"
          >
            <Edit className="mr-2 h-4 w-4" />
            Edit
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={handleDelete}
            disabled={deleting}
            className="cursor-pointer"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            {deleting ? 'Deleting...' : 'Delete'}
          </Button>
        </div>
      </div>

      {/* Destination Details Card */}
      <div className="rounded-lg border bg-card p-6 space-y-6">
        <div>
          <h2 className="text-lg font-semibold mb-4">Destination Details</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            {/* UUID */}
            <div className="space-y-1">
              <label className="text-sm font-medium text-muted-foreground">UUID</label>
              <div className="flex items-center gap-2">
                <code className="flex-1 text-sm bg-muted px-3 py-2 rounded-md font-mono">
                  {destination.uuid}
                </code>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleCopy(destination.uuid)}
                  className="cursor-pointer"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>

            {/* Type */}
            <div className="space-y-1">
              <label className="text-sm font-medium text-muted-foreground">Type</label>
              <div>
                <Badge variant="secondary">{destination.type}</Badge>
              </div>
            </div>

            {/* URL */}
            <div className="space-y-1 md:col-span-2">
              <label className="text-sm font-medium text-muted-foreground">URL</label>
              <div className="flex items-center gap-2">
                <code className="flex-1 text-sm bg-muted px-3 py-2 rounded-md font-mono break-all">
                  {destination.url}
                </code>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => window.open(destination.url, '_blank')}
                  className="cursor-pointer"
                >
                  <ExternalLink className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleCopy(destination.url)}
                  className="cursor-pointer"
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Created At */}
            <div className="space-y-1">
              <label className="text-sm font-medium text-muted-foreground">Created At</label>
              <p className="text-sm">
                {new Date(destination.createdAt).toLocaleString()}
              </p>
            </div>

            {/* Updated At */}
            <div className="space-y-1">
              <label className="text-sm font-medium text-muted-foreground">Updated At</label>
              <p className="text-sm">
                {new Date(destination.updatedAt).toLocaleString()}
              </p>
            </div>

            {/* Disabled At */}
            {destination.disabledAt && (
              <div className="space-y-1 md:col-span-2">
                <label className="text-sm font-medium text-muted-foreground">Disabled At</label>
                <p className="text-sm text-destructive">
                  {new Date(destination.disabledAt).toLocaleString()}
                </p>
              </div>
            )}
          </div>
        </div>

        <Separator />

        {/* Configuration */}
        {destination.config && (
          <div>
            <h3 className="text-base font-semibold mb-3">Configuration</h3>
            <div className="space-y-3">
              {destination.config.rate_limit && (
                <div className="flex justify-between items-center p-3 bg-muted rounded-md">
                  <span className="text-sm font-medium">Rate Limit</span>
                  <span className="text-sm">{destination.config.rate_limit} requests</span>
                </div>
              )}
              {destination.config.rate_limit_period && (
                <div className="flex justify-between items-center p-3 bg-muted rounded-md">
                  <span className="text-sm font-medium">Rate Limit Period</span>
                  <span className="text-sm">{destination.config.rate_limit_period}</span>
                </div>
              )}
              <div className="mt-4">
                <h4 className="text-sm font-medium mb-2">Full Configuration</h4>
                <pre className="text-xs bg-muted p-4 rounded-md overflow-x-auto">
                  {JSON.stringify(destination.config, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Additional Information */}
      <div className="rounded-lg border bg-card p-6">
        <h2 className="text-lg font-semibold mb-4">Endpoint Information</h2>
        <p className="text-sm text-muted-foreground mb-3">
          This destination will receive events at the configured URL:
        </p>
        <div className="flex items-center gap-2">
          <code className="flex-1 text-sm bg-muted px-3 py-2 rounded-md font-mono break-all">
            {destination.url}
          </code>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleCopy(destination.url)}
            className="cursor-pointer"
          >
            {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
          </Button>
        </div>
        {destination.config?.rate_limit && (
          <p className="text-xs text-muted-foreground mt-3">
            Rate limited to {destination.config.rate_limit} requests per {destination.config.rate_limit_period}
          </p>
        )}
      </div>
    </div>
  );
}
