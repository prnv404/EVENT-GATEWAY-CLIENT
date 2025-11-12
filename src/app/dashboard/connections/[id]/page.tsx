import { ConnectionDetails } from '@/components/dashboard/connections/connection-details';
import { ConnectionRulesConfig } from '@/components/dashboard/connections/connection-rules-config';
import { Button } from '@/components/ui/Button';
import { ChevronLeft, Pause, Settings } from 'lucide-react';
import Link from 'next/link';

export default function ConnectionDetailPage({
  params,
}: {  
  params: { id: string };
}) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/dashboard/connections">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Back
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Connection Details
            </h1>
            <p className="text-muted-foreground">
              Manage connection settings and rules
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Pause className="mr-2 h-4 w-4" />
            Pause
          </Button>
          <Button variant="outline" size="sm">
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </Button>
        </div>
      </div>

      <ConnectionDetails connectionId={params.id} />

      <ConnectionRulesConfig connectionId={params.id} />
    </div>
  );
}
