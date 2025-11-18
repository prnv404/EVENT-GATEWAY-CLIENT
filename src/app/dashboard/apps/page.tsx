import { AppsList } from '@/components/dashboard/apps/apps-list';
import { Button } from '@/components/ui/Button';
import { Plus } from 'lucide-react';
import Link from 'next/link';

export default function AppsPage() {
  return (
    <div className="space-y-6 ">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Apps</h1>
          <p className="text-muted-foreground">
            Manage your applications and their event flows
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/apps/new">
            <Plus className="mr-2 h-4 w-4" />
            New App
          </Link>
        </Button>
      </div>

      <AppsList />
    </div>
  );
}
