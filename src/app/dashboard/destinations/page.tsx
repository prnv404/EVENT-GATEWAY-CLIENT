import { DestinationsList } from '@/components/dashboard/destinations/destinations-list';
import { Button } from '@/components/ui/Button';
import { Plus } from 'lucide-react';
import Link from 'next/link';

export default function DestinationsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Destinations</h1>
          <p className="text-muted-foreground">
            Manage your event destinations
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/destinations/new">
            <Plus className="mr-2 h-4 w-4" />
            New Destination
          </Link>
        </Button>
      </div>

      <DestinationsList />
    </div>
  );
}
