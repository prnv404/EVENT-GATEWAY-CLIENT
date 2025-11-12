'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SourcesList } from '@/components/dashboard/sources/sources-list';
import { DestinationsList } from '@/components/dashboard/destinations/destinations-list';
import { ConnectionsList } from '@/components/dashboard/connections/connections-list';

export function AppTabs({ appId }: { appId: string }) {
  return (
    <Tabs defaultValue="connections" className="space-y-4">
      <TabsList>
        <TabsTrigger value="connections">Connections</TabsTrigger>
        <TabsTrigger value="sources">Sources</TabsTrigger>
        <TabsTrigger value="destinations">Destinations</TabsTrigger>
      </TabsList>

      <TabsContent value="connections" className="space-y-4">
        <ConnectionsList />
      </TabsContent>

      <TabsContent value="sources" className="space-y-4">
        <SourcesList  />
      </TabsContent>

      <TabsContent value="destinations" className="space-y-4">
        <DestinationsList  />
      </TabsContent>
    </Tabs>
  );
}
