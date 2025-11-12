import { AppDetails } from '@/components/dashboard/apps/app-details';
import { AppTabs } from '@/components/dashboard/apps/app-tabs';
import { Button } from '@/components/ui/Button';
import { ChevronLeft, Settings } from 'lucide-react';
import Link from 'next/link';

export default function AppDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/dashboard/apps">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Back
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">App Details</h1>
            <p className="text-muted-foreground">
              View and manage your application
            </p>
          </div>
        </div>
        <Button variant="outline" asChild>
          <Link href={`/dashboard/apps/${params.id}/settings`}>
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </Link>
        </Button>
      </div>

      <AppDetails appId={params.id} />

      <AppTabs appId={params.id} />
    </div>
  );
}
