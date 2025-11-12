import { CreateConnectionForm } from '@/components/dashboard/connections/create-connection-form';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function NewConnectionPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <Button variant="ghost" size="sm" asChild className="mb-4">
          <Link href="/dashboard/connections">
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back to Connections
          </Link>
        </Button>
        <h1 className="text-3xl font-bold tracking-tight">
          Create New Connection
        </h1>
        <p className="text-muted-foreground">
          Connect a source to a destination with routing rules
        </p>
      </div>

      <CreateConnectionForm />
    </div>
  );
}
