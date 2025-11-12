import { ConnectionsList } from '@/components/dashboard/connections/connections-list';
import { Button } from '@/components/ui/Button';
import { Plus } from 'lucide-react';
import Link from 'next/link';

export default function ConnectionsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Connections</h1>
          <p className="text-muted-foreground">
            Manage connections between sources and destinations
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/connections/new">
            <Plus className="mr-2 h-4 w-4" />
            New Connection
          </Link>
        </Button>
      </div>

      <ConnectionsList />
    </div>
  );
}
