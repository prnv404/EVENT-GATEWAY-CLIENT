import { CreateAppForm } from '@/components/dashboard/apps/create-app-form';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function NewAppPage() {
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <Button variant="ghost" size="sm" asChild className="mb-4">
          <Link href="/dashboard/apps">
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back to Apps
          </Link>
        </Button>
        <h1 className="text-3xl font-bold tracking-tight">Create New App</h1>
        <p className="text-muted-foreground">
          Set up a new application to start managing async events
        </p>
      </div>

      <CreateAppForm />
    </div>
  );
}
