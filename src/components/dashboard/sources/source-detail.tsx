'use client';

import { useQuery, useMutation } from '@apollo/client';
import { GET_SOURCE, DELETE_SOURCE } from '@/graphql/sources';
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

interface SourceDetailProps {
  sourceId: number;
}

export function SourceDetail({ sourceId }: SourceDetailProps) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);

  const { data, loading, error } = useQuery(GET_SOURCE, {
    variables: { id: sourceId },
  });

  const [deleteSource, { loading: deleting }] = useMutation(DELETE_SOURCE, {
    onCompleted: () => {
      router.push('/dashboard/sources');
    },
  });

  const source = data?.source;

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this source? This action cannot be undone.')) {
      await deleteSource({ variables: { id: sourceId } });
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
        <div className="text-muted-foreground">Loading source...</div>
      </div>
    );
  }

  if (error || !source) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <AlertCircle className="h-12 w-12 text-destructive" />
        <div className="text-center">
          <h2 className="text-lg font-semibold">Source not found</h2>
          <p className="text-sm text-muted-foreground">
            {error?.message || 'The source you are looking for does not exist.'}
          </p>
        </div>
        <Button onClick={() => router.push('/dashboard/sources')}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Sources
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
              onClick={() => router.push('/dashboard/sources')}
              className="cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <h1 className="text-3xl font-bold tracking-tight">{source.name}</h1>
            {source.authenticated && (
              <Badge variant="secondary" className="ml-2">
                <Check className="mr-1 h-3 w-3" />
                Authenticated
              </Badge>
            )}
          </div>
          {source.description && (
            <p className="text-muted-foreground ml-12">{source.description}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push(`/dashboard/sources/${sourceId}/edit`)}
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

      {/* Source Details Card */}
      <div className="rounded-lg border bg-card p-6 space-y-6">
        <div>
          <h2 className="text-lg font-semibold mb-4">Source Details</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            {/* UUID */}
            <div className="space-y-1">
              <label className="text-sm font-medium text-muted-foreground">UUID</label>
              <div className="flex items-center gap-2">
                <code className="flex-1 text-sm bg-muted px-3 py-2 rounded-md font-mono">
                  {source.uuid}
                </code>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleCopy(source.uuid)}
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
                <Badge variant="secondary">{source.type}</Badge>
              </div>
            </div>

            {/* URL */}
            {source.url && (
              <div className="space-y-1 md:col-span-2">
                <label className="text-sm font-medium text-muted-foreground">URL</label>
                <div className="flex items-center gap-2">
                  <code className="flex-1 text-sm bg-muted px-3 py-2 rounded-md font-mono break-all">
                    {source.url}
                  </code>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => window.open(source.url, '_blank')}
                    className="cursor-pointer"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleCopy(source.url)}
                    className="cursor-pointer"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* Created At */}
            <div className="space-y-1">
              <label className="text-sm font-medium text-muted-foreground">Created At</label>
              <p className="text-sm">
                {new Date(source.createdAt).toLocaleString()}
              </p>
            </div>

            {/* Updated At */}
            <div className="space-y-1">
              <label className="text-sm font-medium text-muted-foreground">Updated At</label>
              <p className="text-sm">
                {new Date(source.updatedAt).toLocaleString()}
              </p>
            </div>

            {/* Disabled At */}
            {source.disabledAt && (
              <div className="space-y-1 md:col-span-2">
                <label className="text-sm font-medium text-muted-foreground">Disabled At</label>
                <p className="text-sm text-destructive">
                  {new Date(source.disabledAt).toLocaleString()}
                </p>
              </div>
            )}
          </div>
        </div>

        <Separator />

        {/* Configuration */}
        <div>
          <h3 className="text-base font-semibold mb-3">Configuration</h3>
          <pre className="text-xs bg-muted p-4 rounded-md overflow-x-auto">
            {JSON.stringify(source.config, null, 2)}
          </pre>
        </div>
      </div>

      {/* Additional Information */}
      <div className="rounded-lg border bg-card p-6">
        <h2 className="text-lg font-semibold mb-4">Webhook Endpoint</h2>
        <p className="text-sm text-muted-foreground mb-3">
          Send events to this source using the following webhook endpoint:
        </p>
        <div className="flex items-center gap-2">
          <code className="flex-1 text-sm bg-muted px-3 py-2 rounded-md font-mono break-all">
            {`${window.location.origin}/api/webhook/source/${source.uuid}`}
          </code>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleCopy(`${window.location.origin}/api/webhook/source/${source.uuid}`)}
            className="cursor-pointer"
          >
            {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
          </Button>
        </div>
      </div>
    </div>
  );
}
