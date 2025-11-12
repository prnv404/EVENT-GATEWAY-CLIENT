import { SourcesList } from '@/components/dashboard/sources/sources-list';
import { Button } from '@/components/ui/Button';
import { Plus } from 'lucide-react';
import Link from 'next/link';

export default function SourcesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Sources</h1>
          <p className="text-muted-foreground">
            Manage your event sources and webhooks
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/sources/new">
            <Plus className="mr-2 h-4 w-4" />
            New Source
          </Link>
        </Button>
      </div>

      <SourcesList />
    </div>
  );
}
