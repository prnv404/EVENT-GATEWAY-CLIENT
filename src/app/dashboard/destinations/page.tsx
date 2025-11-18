import { DestinationsList } from '@/components/dashboard/destinations/destinations-list';
import { Button } from '@/components/ui/Button';
import { Plus, Info } from 'lucide-react';
import Link from 'next/link';

export default function DestinationsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-semibold">Destinations</h1>
          <button className="p-1 hover:bg-accent rounded-full transition-colors">
            <Info className="h-4 w-4 text-muted-foreground" />
          </button>
        </div>
        <Button 
          asChild
          className="bg-blue-600 hover:bg-blue-700 text-white"
        >
          <Link href="/dashboard/destinations/new" className="flex items-center gap-2">
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20">
              <Plus className="h-3 w-3" />
            </div>
            New destination
          </Link>
        </Button>
      </div>

      <DestinationsList />
    </div>
  );
}
