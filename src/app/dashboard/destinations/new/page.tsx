import { CreateDestinationForm } from '@/components/dashboard/destinations/create-destination-form';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function NewDestinationPage() {
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <Button variant="ghost" size="sm" asChild className="mb-4">
          <Link href="/dashboard/destinations">
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back to Destinations
          </Link>
        </Button>
        <h1 className="text-3xl font-bold tracking-tight">
          Create New Destination
        </h1>
        <p className="text-muted-foreground">
          Add a destination to send events to
        </p>
      </div>

      <CreateDestinationForm />
    </div>
  );
}
