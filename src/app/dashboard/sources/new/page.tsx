import { CreateSourceForm } from '@/components/dashboard/sources/create-source-form';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function NewSourcePage() {
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <Button variant="ghost" size="sm" asChild className="mb-4">
          <Link href="/dashboard/sources">
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back to Sources
          </Link>
        </Button>
        <h1 className="text-3xl font-bold tracking-tight">Create New Source</h1>
        <p className="text-muted-foreground">
          Set up an endpoint to receive events
        </p>
      </div>

      <CreateSourceForm />
    </div>
  );
}
